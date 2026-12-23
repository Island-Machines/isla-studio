//! Storage, observation and, only when the owner switches it on, a fixed list of named movements.
mod motion;
mod observe;
mod review;
use anyhow::{Context, Result, ensure};
use base64::{Engine, engine::general_purpose::URL_SAFE_NO_PAD as B64};
use island_link::{
    Bundle, HOST_NAME, MAX_BUNDLE, MAX_RPC, Pairing, atomic, digest, now, read_limited,
    wire::device_server::{Device, DeviceServer},
    wire::*,
};
use serde::{Deserialize, Serialize};
use std::{
    collections::VecDeque,
    fs,
    path::{Path, PathBuf},
    sync::Mutex,
    time::Duration,
};
use subtle::ConstantTimeEq;
use tokio::net::TcpListener;
use tokio_stream::wrappers::{ReceiverStream, TcpListenerStream};
use tonic::{
    Request, Response, Status,
    transport::{Identity, Server, ServerTlsConfig},
};

#[derive(Serialize, Deserialize)]
pub struct Credentials {
    pub cert: String,
    key: String,
    secret: String,
    profile: String,
    revision: String,
}
impl Credentials {
    pub fn read(root: &Path) -> Result<Self> {
        Ok(serde_json::from_slice(&read_limited(
            &root.join("identity.json"),
            16384,
        )?)?)
    }
    pub fn init(root: &Path, profile: &str, revision: &str) -> Result<Self> {
        island_link::label(profile)?;
        island_link::label(revision)?;
        fs::create_dir_all(root)?;
        let file = root.join("identity.json");
        if file.try_exists()? {
            let mut known = Self::read(root)?;
            // A newer robot profile after an upgrade. Identity and pairing key stay the same.
            if known.profile == profile && known.revision != revision {
                known.revision = revision.into();
                atomic(&file, &serde_json::to_vec(&known)?, true)?;
            }
            return Ok(known);
        }
        let pair = rcgen::KeyPair::generate()?;
        let cert = rcgen::CertificateParams::new(vec![HOST_NAME.into()])?.self_signed(&pair)?;
        let mut buf = [0; 32];
        getrandom::fill(&mut buf).map_err(|_| anyhow::anyhow!("Random generator unavailable"))?;
        let credentials = Self {
            cert: cert.pem(),
            key: pair.serialize_pem(),
            secret: B64.encode(buf),
            profile: profile.into(),
            revision: revision.into(),
        };
        atomic(&file, &serde_json::to_vec(&credentials)?, false)?;
        Ok(credentials)
    }
    pub fn pair(&self, addr: std::net::SocketAddr) -> Result<Pairing> {
        ensure!(
            !addr.ip().is_unspecified() && addr.port() != 0,
            "Enter this device's reachable IP address and port"
        );
        Ok(Pairing {
            endpoint: addr.to_string(),
            cert: self.cert.clone(),
            token: self.secret.clone(),
        })
    }
    pub fn rotate(mut self, root: &Path) -> Result<()> {
        let mut buf = [0; 32];
        getrandom::fill(&mut buf).map_err(|_| anyhow::anyhow!("Random generator unavailable"))?;
        self.secret = B64.encode(buf);
        atomic(
            &root.join("identity.json"),
            &serde_json::to_vec(&self)?,
            true,
        )
    }
}
struct Runtime {
    root: PathBuf,
    feedback: PathBuf,
    reviews: PathBuf,
    profile: String,
    revision: String,
    id: String,
    changes: Mutex<VecDeque<String>>,
    writes: tokio::sync::Mutex<()>,
    motion: Option<motion::Motion>,
}
fn io_status(e: impl std::fmt::Display) -> Status {
    Status::internal(e.to_string())
}
impl Runtime {
    fn log(&self, msg: String) {
        let mut events = self.changes.lock().unwrap();
        if events.len() >= 40 {
            events.pop_back();
        }
        events.push_front(format!("{} {}", now(), msg));
    }
    fn files(&self) -> PathBuf {
        self.root.join("programs")
    }
    fn records(&self) -> Result<Vec<Record>> {
        let mut result = Vec::new();
        for entry in fs::read_dir(self.files())? {
            let e = entry?;
            if e.path().extension().is_none_or(|x| x != "islandpkg") || !e.file_type()?.is_file() {
                continue;
            }
            let bytes = read_limited(&e.path(), MAX_BUNDLE)?;
            let b = Bundle::decode(&bytes).context("Stored program failed its integrity check")?;
            ensure!(
                e.file_name().to_str() == Some(&format!("{}.islandpkg", b.digest)),
                "Mismatched file name"
            );
            let stored = e
                .metadata()?
                .modified()?
                .duration_since(std::time::UNIX_EPOCH)?
                .as_millis() as u64;
            result.push(b.record(stored, bytes.len() as u64));
        }
        result.sort_by_key(|v| std::cmp::Reverse(v.stored_ms));
        Ok(result)
    }
    async fn info(&self) -> DeviceInfo {
        let mut v = DeviceInfo {
            id: self.id.clone(),
            profile: self.profile.clone(),
            revision: self.revision.clone(),
            runtime: env!("CARGO_PKG_VERSION").into(),
            name: fs::read_to_string(self.root.join("label"))
                .unwrap_or_else(|_| "Island Runtime".into()),
            motion: self.motion.is_some(),
            events: self.changes.lock().unwrap().iter().cloned().collect(),
            ..Default::default()
        };
        observe::resources(&self.root, &mut v).await;
        v
    }
}
type Reply<T> = Result<Response<T>, Status>;
#[tonic::async_trait]
impl Device for Runtime {
    async fn inspect(&self, _: Request<Empty>) -> Reply<DeviceInfo> {
        Ok(Response::new(self.info().await))
    }
    type WatchStream = ReceiverStream<Result<Reading, Status>>;
    async fn watch(&self, _: Request<Empty>) -> Reply<Self::WatchStream> {
        let (tx, rx) = tokio::sync::mpsc::channel(1);
        let path = self.feedback.clone();
        tokio::spawn(async move {
            let mut ticks = tokio::time::interval(Duration::from_millis(50));
            ticks.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
            let mut seq = 0;
            let mut last = 0;
            let mut previous = String::new();
            loop {
                ticks.tick().await;
                if tx.is_closed() {
                    break;
                }
                seq += 1;
                let (frame, status) = match observe::feedback(&path) {
                    Ok(Some(f)) if f.timestamp_ms >= last => {
                        last = f.timestamp_ms;
                        (Some(f), "live")
                    }
                    Ok(Some(_)) => (None, "out of order"),
                    Ok(None) => (None, "no sensor source"),
                    Err(e) if e.to_string() == "Stale feedback" => (None, "stale"),
                    Err(_) => (None, "invalid sensor data"),
                };
                // A loss of freshness is always reported immediately. Idle links need
                // only a heartbeat. Never queue old encoder samples on slow links.
                if frame.is_none() && previous == status && seq % 10 != 0 {
                    continue;
                }
                previous = status.to_owned();
                let msg = Reading {
                    seq,
                    sent_ms: now(),
                    source: "local feedback bridge".into(),
                    frame,
                    status: status.into(),
                };
                if tx.send(Ok(msg)).await.is_err() {
                    break;
                }
            }
        });
        Ok(Response::new(ReceiverStream::new(rx)))
    }
    async fn inventory(&self, _: Request<Empty>) -> Reply<InventoryList> {
        Ok(Response::new(InventoryList {
            items: self.records().map_err(io_status)?,
        }))
    }
    async fn review(&self, req: Request<Selection>) -> Reply<ReviewStatus> {
        let hash = req.into_inner().digest;
        if !island_link::valid_digest(&hash) {
            return Err(Status::invalid_argument("Invalid version"));
        }
        Ok(Response::new(review::check(
            &self.reviews,
            &hash,
            &self.id,
            &self.profile,
            &self.revision,
        )))
    }
    async fn store(&self, req: Request<Upload>) -> Reply<Record> {
        let bytes = req.into_inner().package;
        let b = Bundle::decode(&bytes).map_err(|e| Status::invalid_argument(e.to_string()))?;
        if b.snapshot.profile != self.profile || b.snapshot.revision != self.revision {
            return Err(Status::failed_precondition(
                "Robot profile or revision does not match",
            ));
        }
        let _lock = self.writes.lock().await;
        let records = self.records().map_err(io_status)?;
        if let Some(r) = records.iter().find(|r| r.digest == b.digest) {
            return Ok(Response::new(r.clone()));
        }
        if records.iter().any(|r| {
            r.name.eq_ignore_ascii_case(&b.snapshot.name)
                && (r.name != b.snapshot.name || r.version == b.snapshot.version)
        }) {
            return Err(Status::already_exists(
                "A different copy already has this name and version",
            ));
        }
        if records.len() >= 256
            || fs2::available_space(&self.root).unwrap_or(0)
                < (bytes.len() + 16 * 1024 * 1024) as u64
        {
            return Err(Status::resource_exhausted("Not enough program storage"));
        }
        atomic(
            &self.files().join(format!("{}.islandpkg", b.digest)),
            &bytes,
            false,
        )
        .map_err(io_status)?;
        self.log(format!(
            "Stored {} v{} • no execution",
            b.snapshot.name, b.snapshot.version
        ));
        Ok(Response::new(b.record(now(), bytes.len() as u64)))
    }
    async fn fetch(&self, req: Request<Selection>) -> Reply<Upload> {
        let hash = req.into_inner().digest;
        if !island_link::valid_digest(&hash) {
            return Err(Status::invalid_argument("Invalid version"));
        }
        let path = self.files().join(format!("{hash}.islandpkg"));
        if !path.symlink_metadata().is_ok_and(|m| m.is_file()) {
            return Err(Status::not_found("Stored copy unavailable"));
        }
        let package = read_limited(&path, MAX_BUNDLE).map_err(io_status)?;
        let b = Bundle::decode(&package).map_err(io_status)?;
        if b.digest != hash {
            return Err(Status::data_loss(
                "Stored copy does not match requested version",
            ));
        }
        Ok(Response::new(Upload { package }))
    }
    async fn remove(&self, req: Request<Selection>) -> Reply<Empty> {
        let hash = req.into_inner().digest;
        if !island_link::valid_digest(&hash) {
            return Err(Status::invalid_argument("Invalid version"));
        }
        let _lock = self.writes.lock().await;
        match observe::feedback(&self.feedback) {
            Ok(None) => {}
            Ok(Some(f)) if f.program_running == Some(false) => {}
            _ => {
                return Err(Status::failed_precondition(
                    "Cannot remove storage while the local supervisor is active or stale",
                ));
            }
        }
        fs::remove_file(self.files().join(format!("{hash}.islandpkg"))).map_err(io_status)?;
        self.log(format!("Removed stored copy {}", &hash[..12]));
        Ok(Response::new(Empty {}))
    }
    async fn r#move(&self, req: Request<Order>) -> Reply<Moved> {
        let order = req.into_inner();
        let motion = self.motion.as_ref().ok_or_else(|| {
            Status::failed_precondition(
                "Motion is switched off on this robot. Its owner can switch it on.",
            )
        })?;
        let message = motion
            .run(&order)
            .await
            .map_err(|e| Status::failed_precondition(format!("{e:#}")))?;
        self.log(format!("Movement {}", order.name));
        Ok(Response::new(Moved { message }))
    }
    async fn rename(&self, req: Request<Label>) -> Reply<DeviceInfo> {
        let name = req.into_inner().name;
        island_link::label(&name).map_err(|e| Status::invalid_argument(e.to_string()))?;
        atomic(&self.root.join("label"), name.as_bytes(), true).map_err(io_status)?;
        self.log(format!("Device renamed to {name}"));
        Ok(Response::new(self.info().await))
    }
}
pub async fn serve(root: PathBuf, identity: Credentials, listener: TcpListener) -> Result<()> {
    let feedback = root.join("feedback.json");
    serve_with_feedback(root, identity, listener, feedback, None).await
}

pub async fn serve_with_feedback(
    root: PathBuf,
    identity: Credentials,
    listener: TcpListener,
    feedback: PathBuf,
    movement: Option<PathBuf>,
) -> Result<()> {
    fs::create_dir_all(root.join("programs"))?;
    let id = digest(identity.cert.as_bytes());
    let reviews = std::env::var_os("ISLAND_REVIEW_DIR")
        .map(PathBuf::from)
        .unwrap_or_else(|| root.join("reviews"));
    let runtime = Runtime {
        root,
        id,
        feedback,
        reviews,
        profile: identity.profile,
        revision: identity.revision,
        changes: Mutex::default(),
        writes: Default::default(),
        motion: movement.map(motion::Motion::new).transpose()?,
    };
    runtime.log("Runtime started idle".into());
    let service = DeviceServer::new(runtime)
        .max_decoding_message_size(MAX_RPC)
        .max_encoding_message_size(MAX_RPC);
    let auth =
        tonic::service::interceptor::InterceptedService::new(service, move |req: Request<()>| {
            let ok = req
                .metadata()
                .get("x-island-key")
                .is_some_and(|key| bool::from(key.as_bytes().ct_eq(identity.secret.as_bytes())));
            if ok {
                Ok(req)
            } else {
                Err(Status::unauthenticated("Invalid pairing key"))
            }
        });
    let tls = Identity::from_pem(identity.cert, identity.key);
    Server::builder()
        .tls_config(ServerTlsConfig::new().identity(tls))?
        .concurrency_limit_per_connection(12)
        .add_service(auth)
        .serve_with_incoming(TcpListenerStream::new(listener))
        .await?;
    Ok(())
}
