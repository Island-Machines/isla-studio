use super::Events;
use anyhow::{Context, Result, bail, ensure};
use island_link::{Bundle, MAX_RPC, Pairing, digest, wire::device_client::DeviceClient, wire::*};
use serde_json::{Value, json};
use tokio::time::{Duration, timeout};
use tonic::transport::Channel;

pub struct Link {
    pair: Pairing,
    client: DeviceClient<Channel>,
    stream: tokio::task::JoinHandle<()>,
    pub id: String,
}
impl Drop for Link {
    fn drop(&mut self) {
        self.stream.abort();
    }
}
impl Link {
    pub async fn new(code: &str, emit: Events) -> Result<(Self, DeviceInfo)> {
        let pair = Pairing::parse(code).context("Check the device pairing code")?;
        let mut client = DeviceClient::new(
            pair.connect()
                .await
                .context("Unable to connect securely. Check Wi-Fi, address and pairing code.")?,
        )
        .max_encoding_message_size(MAX_RPC)
        .max_decoding_message_size(MAX_RPC);
        let info = timeout(
            Duration::from_secs(6),
            client.inspect(pair.request(Empty {})),
        )
        .await??
        .into_inner();
        ensure!(
            info.id == digest(pair.cert.as_bytes()),
            "Unexpected device identity"
        );
        ensure!(
            info.reported_ms > 0,
            "This runtime is missing the current host report. Check the runtime version."
        );
        let mut readings = timeout(Duration::from_secs(5), client.watch(pair.request(Empty {})))
            .await??
            .into_inner();
        let id = info.id.clone();
        let identifier = id.clone();
        let stream = tokio::spawn(async move {
            let mut last = 0;
            while let Ok(Ok(Some(msg))) = timeout(Duration::from_secs(2), readings.message()).await
            {
                if msg.seq <= last {
                    break;
                }
                last = msg.seq;
                emit(json!({"channel":"feedback","id":identifier,"data":msg}));
            }
            emit(json!({"channel":"lost","id":identifier,"data":null}));
        });
        Ok((
            Self {
                pair,
                client,
                stream,
                id,
            },
            info,
        ))
    }
    /// Prepared under the link lock, sent after it is released: Stop never queues behind another request.
    pub fn order(&self, args: &Value) -> Result<(DeviceClient<Channel>, tonic::Request<Order>)> {
        ensure!(self.id == args["device"], "Select the connected device");
        let numbers = args["numbers"]
            .as_array()
            .map(|v| v.iter().filter_map(Value::as_f64).collect())
            .unwrap_or_default();
        let name = args["name"].as_str().context("Choose a movement")?.into();
        let request = self.pair.request(Order { name, numbers });
        Ok((self.client.clone(), request))
    }
    pub async fn perform(
        &mut self,
        action: &str,
        args: &Value,
        bundle: Option<Bundle>,
    ) -> Result<Value> {
        ensure!(self.id == args["device"], "Select the connected device");
        ensure!(
            !self.stream.is_finished(),
            "Connection lost. Reconnect to continue."
        );
        let p = &self.pair;
        let c = &mut self.client;
        let result = match action {
            "inspect" => json!(c.inspect(p.request(Empty {})).await?.into_inner()),
            "inventory" => json!(c.inventory(p.request(Empty {})).await?.into_inner().items),
            "rename" => json!(
                c.rename(p.request(Label {
                    name: args["name"].as_str().context("Enter a name")?.to_string()
                }))
                .await?
                .into_inner()
            ),
            "review" => {
                let digest = args["digest"]
                    .as_str()
                    .context("Choose a program version")?;
                ensure!(island_link::valid_digest(digest), "Invalid version");
                let result = c
                    .review(p.request(Selection {
                        digest: digest.into(),
                    }))
                    .await?
                    .into_inner();
                if let Some(r) = &result.record {
                    ensure!(
                        r.digest == digest && r.device_id == self.id,
                        "Unexpected review record"
                    );
                }
                json!(result)
            }
            "store" => {
                let b = bundle.context("Select a local version")?;
                let item = c
                    .store(p.request(Upload {
                        package: serde_json::to_vec(&b)?,
                    }))
                    .await?
                    .into_inner();
                ensure!(item.digest == b.digest, "Stored version does not match");
                json!(item)
            }
            "fetch" => {
                let digest = args["digest"].as_str().context("Choose a stored version")?;
                let response = c
                    .fetch(p.request(Selection {
                        digest: digest.into(),
                    }))
                    .await?
                    .into_inner();
                let b = Bundle::decode(&response.package)?;
                ensure!(b.digest == digest, "Unexpected program digest");
                json!(b)
            }
            "remove" => {
                c.remove(p.request(Selection {
                    digest: args["digest"].as_str().context("Choose a version")?.into(),
                }))
                .await?;
                Value::Null
            }
            _ => bail!("Unknown device operation"),
        };
        Ok(result)
    }
}
