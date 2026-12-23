use anyhow::{Context, Result, bail, ensure};
use island_link::{
    Bundle, MAX_BUNDLE, MAX_TEXT, Snapshot, atomic, label, now, read_limited, source_path,
    valid_digest, wire::Record,
};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::{
    collections::BTreeMap,
    fs,
    path::{Path, PathBuf},
};

pub type Files = BTreeMap<String, String>;

#[derive(Serialize, Deserialize, Clone)]
pub struct Project {
    pub name: String,
    pub profile: String,
    pub revision: String,
    pub entry: String,
    pub schema: u32,
}
#[derive(Serialize, Deserialize, Clone)]
#[serde(default)]
pub struct Preferences {
    pub theme: String,
    pub font_size: u8,
    pub python: String,
    pub project: PathBuf,
    pub recent: Vec<PathBuf>,
    pub shadows: bool,
    pub resolution: String,
    pub templates: Vec<Value>,
    pub robot: String,
    pub lessons: Vec<String>,
}
impl Default for Preferences {
    fn default() -> Self {
        Self {
            theme: "futuristic".into(),
            font_size: 16,
            shadows: true,
            resolution: "balanced".into(),
            python: String::new(),
            project: PathBuf::new(),
            recent: vec![],
            templates: vec![],
            robot: "luma-1".into(),
            lessons: vec![],
        }
    }
}
#[derive(Deserialize, Serialize, Clone)]
pub struct Profile {
    pub schema: u32,
    pub id: String,
    pub name: String,
    pub maker: String,
    pub version: String,
    #[serde(default)]
    pub description: String,
    #[serde(default)]
    pub assumed: Vec<String>,
    /// Earlier versions whose projects run unchanged on this one.
    #[serde(default)]
    pub supersedes: Vec<String>,
    #[serde(default)]
    pub kind: String,
    #[serde(default)]
    pub motion: String,
    #[serde(default)]
    pub hardware: bool,
    #[serde(default)]
    pub limits: BTreeMap<String, f64>,
}
pub fn from_file<T: serde::de::DeserializeOwned>(p: &Path) -> Result<T> {
    serde_json::from_slice(&read_limited(p, MAX_TEXT)?)
        .with_context(|| format!("Invalid {}", p.display()))
}
fn plain(p: &Path) -> Result<()> {
    let meta = fs::symlink_metadata(p)?;
    ensure!(meta.is_file(), "Only ordinary files are allowed here");
    Ok(())
}
pub fn child_path(dir: &Path, name: &str) -> Result<PathBuf> {
    source_path(name)?;
    let mut path = dir.to_owned();
    for component in name.split('/') {
        path.push(component);
        if let Ok(meta) = fs::symlink_metadata(&path) {
            ensure!(!meta.is_symlink(), "Links are not allowed in source paths");
        }
    }
    Ok(path)
}
pub fn materialize(dir: &Path, files: &Files) -> Result<()> {
    for (name, content) in files {
        let path = child_path(dir, name)?;
        fs::create_dir_all(path.parent().unwrap())?;
        atomic(&path, content.as_bytes(), false)?;
    }
    Ok(())
}

pub fn sources(dir: &Path) -> Result<Files> {
    fn collect(
        root: &Path,
        p: &Path,
        lines: &mut Files,
        total: &mut usize,
        depth: usize,
    ) -> Result<()> {
        if depth >= 8 {
            return Ok(());
        }
        for e in fs::read_dir(p)? {
            let e = e?;
            let path = e.path();
            let name = e.file_name().to_string_lossy().to_string();
            if name.starts_with('.')
                || matches!(
                    name.as_str(),
                    "__pycache__" | "node_modules" | "target" | "build" | "artifacts"
                )
            {
                continue;
            }
            if e.file_type()?.is_dir() {
                collect(root, &path, lines, total, depth + 1)?;
                continue;
            }
            if !e.file_type()?.is_file() {
                continue;
            }
            let relative = path
                .strip_prefix(root)?
                .to_str()
                .context("Non-UTF8 path")?
                .replace('\\', "/");
            if source_path(&relative).is_err() {
                continue;
            }
            let bytes = read_limited(&path, MAX_TEXT)?;
            *total += bytes.len();
            ensure!(
                lines.len() < 256 && *total <= MAX_BUNDLE,
                "Project sources exceed 256 files or 8 MiB"
            );
            lines.insert(
                relative,
                String::from_utf8(bytes).context("Source must be UTF-8 text")?,
            );
        }
        Ok(())
    }
    let mut data = Files::new();
    collect(dir, dir, &mut data, &mut 0, 0)?;
    Ok(data)
}
fn manifest(dir: &Path) -> Result<Project> {
    let path = dir.join("island.json");
    ensure!(
        path.is_file(),
        "Choose a project folder containing island.json"
    );
    plain(&path)?;
    let v: Project = from_file(&path)?;
    ensure!(v.schema == 1, "Unsupported project format");
    label(&v.name)?;
    label(&v.profile)?;
    label(&v.revision)?;
    plain(&child_path(dir, &v.entry)?)?;
    ensure!(
        v.entry.ends_with(".py"),
        "Project entry must be a Python file"
    );
    Ok(v)
}
fn profile(path: &Path) -> Result<Profile> {
    let p: Profile = from_file(&path.join("profile.json"))?;
    label(&p.id)?;
    label(&p.version)?;
    label(&p.name)?;
    ensure!(
        p.schema == 1 && path.file_name() == Some(p.id.as_ref()),
        "Profile ID must match the folder name"
    );
    Ok(p)
}
pub struct Workspace {
    pub home: PathBuf,
    pub resources: PathBuf,
    pub prefs: Preferences,
    pub trusted: bool,
    pub recovery: Option<String>,
}
impl Workspace {
    pub fn load(home: PathBuf, resources: PathBuf) -> Result<Self> {
        for sub in ["Projects", "Profiles", "Programs", "Runs"] {
            fs::create_dir_all(home.join(sub))?;
        }
        let home = home.canonicalize()?;
        let p = home.join("preferences.json");
        let mut recovery = None;
        let mut prefs: Preferences = if p.is_file() {
            let bytes = read_limited(&p, MAX_TEXT)?;
            match serde_json::from_slice(&bytes) {
                Ok(prefs) => prefs,
                Err(_) => {
                    let backup = format!("preferences-{}.bak", now());
                    atomic(&home.join(&backup), &bytes, false)?;
                    recovery = Some(format!(
                        "Unreadable settings were saved as {backup}. Studio restored the default settings."
                    ));
                    Preferences::default()
                }
            }
        } else {
            Preferences::default()
        };
        if !matches!(prefs.theme.as_str(), "default" | "futuristic") {
            prefs.theme = "default".into();
        }
        if !matches!(
            prefs.resolution.as_str(),
            "economy" | "balanced" | "high" | "compatibility"
        ) {
            prefs.resolution = "balanced".into();
        }
        prefs.font_size = prefs.font_size.clamp(12, 28);
        prefs.templates.retain(|t| {
            t["name"].is_string()
                && t["entry"].is_string()
                && t["params"].is_object()
                && t["args"].is_array()
        });
        let mut result = Self {
            home,
            resources,
            prefs,
            trusted: false,
            recovery,
        };
        let current = result.prefs.project.clone();
        if current.as_os_str().is_empty() || result.select(&current, false).is_err() {
            if !current.as_os_str().is_empty() {
                result.recovery = Some(format!(
                    "Could not reopen {}. The original folder is unchanged. Open it again from Projects to see the problem.",
                    current.display()
                ));
            }
            let recent = result.prefs.recent.clone();
            for path in recent {
                if result.open(&path, false).is_ok() {
                    return Ok(result);
                }
            }
            let mut name = "First steps".to_owned();
            let mut n = 1;
            while result.projects_dir().join(&name).exists() {
                n += 1;
                name = format!("First steps {n}");
            }
            result.create(&name, "luma-1", None, "blocks", None)?;
        }
        Ok(result)
    }
    pub fn persist(&self) -> Result<()> {
        atomic(
            &self.home.join("preferences.json"),
            &serde_json::to_vec_pretty(&self.prefs)?,
            true,
        )
    }
    pub fn projects_dir(&self) -> PathBuf {
        self.home.join("Projects")
    }
    pub fn python(&self) -> PathBuf {
        if !self.prefs.python.is_empty() {
            return self.prefs.python.clone().into();
        }
        let (portable, local) = if cfg!(windows) {
            ("interpreter/python.exe", ".venv/Scripts/python.exe")
        } else {
            ("interpreter/bin/python3", ".venv/bin/python")
        };
        for rel in [portable, local] {
            let p = self.resources.join(rel);
            if p.is_file() {
                return p;
            }
        }
        if cfg!(windows) {
            "python.exe".into()
        } else {
            "python3".into()
        }
    }
    pub fn profile_path(&self, id: &str) -> Result<PathBuf> {
        label(id)?;
        for root in [self.resources.join("profiles"), self.home.join("Profiles")] {
            let folder = root.join(id);
            if folder.join("profile.json").is_file() {
                return Ok(folder);
            }
        }
        bail!("Install the {id} robot profile before opening this project")
    }
    pub fn bundled(&self, id: &str) -> bool {
        self.resources
            .join("profiles")
            .join(id)
            .join("profile.json")
            .is_file()
    }
    pub fn project(&self) -> Result<Project> {
        manifest(&self.prefs.project)
    }
    pub fn current_profile(&self) -> Result<PathBuf> {
        let m = self.project()?;
        let p = self.profile_path(&m.profile)?;
        ensure!(
            profile(&p)?.version == m.revision,
            "Project requires {} {}",
            m.profile,
            m.revision
        );
        Ok(p)
    }
    pub fn profiles(&self) -> Result<Vec<Profile>> {
        let mut list = Vec::new();
        for root in [self.resources.join("profiles"), self.home.join("Profiles")] {
            for e in fs::read_dir(root)? {
                let dir = e?.path();
                if let Ok(data) = profile(&dir) {
                    list.push(data)
                }
            }
        }
        Ok(list)
    }
    pub fn scene(&self, id: &str) -> Result<Vec<u8>> {
        let dir = self.profile_path(id)?;
        let rig: Value = from_file(&dir.join("rig.json"))?;
        let data = read_limited(&dir.join("scene.bin"), 64 * 1024 * 1024)?;
        crate::rig::check(&rig, &data)?;
        Ok(data)
    }
    pub fn install_profile(&self, folder: &Path) -> Result<()> {
        let p = profile(folder)?;
        ensure!(
            self.profile_path(&p.id).is_err(),
            "A profile with this ID is already installed"
        );
        let target = self.home.join("Profiles");
        let temp = tempfile::tempdir_in(&target)?;
        for file in ["profile.json", "model.xml", "rig.json", "scene.bin"] {
            let src = folder.join(file);
            plain(&src)?;
            let data = read_limited(
                &src,
                if file == "scene.bin" {
                    64 * 1024 * 1024
                } else {
                    MAX_TEXT
                },
            )?;
            atomic(&temp.path().join(file), &data, false)?;
        }
        let rig: Value = from_file(&temp.path().join("rig.json"))?;
        let data = read_limited(&temp.path().join("scene.bin"), 64 * 1024 * 1024)?;
        crate::rig::check(&rig, &data)?;
        let mesh = folder.join("meshes");
        if mesh.try_exists()? {
            ensure!(
                fs::symlink_metadata(&mesh)?.is_dir(),
                "Expected a meshes directory"
            );
            let assets = temp.path().join("meshes");
            fs::create_dir_all(&assets)?;
            let mut size = 0;
            for file in fs::read_dir(mesh)? {
                let e = file?;
                ensure!(e.file_type()?.is_file(), "Expected ordinary mesh files");
                size += e.metadata()?.len();
                ensure!(size <= 1024 * 1024 * 1024, "Profile assets exceed 1 GiB");
                fs::copy(e.path(), assets.join(e.file_name()))?;
            }
        }
        fs::rename(temp.path(), target.join(&p.id))?;
        Ok(())
    }
    /// Projects made for an earlier, compatible profile version move to the installed one.
    fn upgrade(&self, folder: &Path) -> Result<Project> {
        let mut m = manifest(folder)?;
        let p = profile(&self.profile_path(&m.profile)?)?;
        if p.version != m.revision && p.supersedes.contains(&m.revision) {
            m.revision = p.version;
            atomic(
                &folder.join("island.json"),
                &serde_json::to_vec_pretty(&m)?,
                true,
            )?;
        }
        Ok(m)
    }
    pub fn open(&mut self, folder: &Path, trusted: bool) -> Result<()> {
        self.select(folder, trusted)?;
        self.prefs.recent.retain(|v| v != &self.prefs.project);
        self.prefs.recent.insert(0, self.prefs.project.clone());
        self.prefs.recent.truncate(32);
        self.persist()
    }
    pub fn select(&mut self, folder: &Path, trusted: bool) -> Result<()> {
        let path = folder.canonicalize()?;
        let m = self.upgrade(&path)?;
        ensure!(
            profile(&self.profile_path(&m.profile)?)?.version == m.revision,
            "Install {} version {}",
            m.profile,
            m.revision
        );
        let files = sources(&path)?;
        ensure!(files.contains_key(&m.entry), "Project entry unavailable");
        self.prefs.project = path;
        self.trusted = trusted;
        Ok(())
    }
    pub fn create(
        &mut self,
        name: &str,
        id: &str,
        parent: Option<&Path>,
        template: &str,
        copy: Option<Snapshot>,
    ) -> Result<()> {
        label(name)?;
        let p = profile(&self.profile_path(id)?)?;
        let dest = parent
            .map(Path::to_owned)
            .unwrap_or_else(|| self.projects_dir());
        ensure!(dest.is_dir(), "Choose an existing parent folder");
        let folder = dest.join(name);
        ensure!(
            !folder.try_exists()?,
            "A folder with that name already exists"
        );
        let parent = dest.canonicalize()?;
        ensure!(
            !parent.starts_with(self.home.join("Programs"))
                && !parent.starts_with(self.home.join("Runs")),
            "Choose a project location"
        );
        ensure!(
            matches!(
                template,
                "blocks" | "empty-blocks" | "python" | "reach" | "empty"
            ),
            "Unknown project template"
        );
        ensure!(
            template != "reach" || id == "luma-1",
            "The reach example needs Luma-1"
        );
        let trusted = copy.is_none() && self.bundled(id);
        let (entry, files) = match copy {
            Some(s) => {
                ensure!(
                    s.profile == id
                        && (s.revision == p.version || p.supersedes.contains(&s.revision)),
                    "Incompatible program revision"
                );
                (s.entry, s.files)
            }
            None => (
                if matches!(template, "blocks" | "empty-blocks" | "python") {
                    "main.py"
                } else {
                    "controller.py"
                }
                .to_owned(),
                sources(&self.resources.join("templates").join(template))?,
            ),
        };
        let m = Project {
            schema: 1,
            name: name.into(),
            profile: p.id,
            revision: p.version,
            entry,
        };
        let staging = tempfile::tempdir_in(&dest)?;
        materialize(staging.path(), &files)?;
        atomic(
            &staging.path().join("island.json"),
            &serde_json::to_vec_pretty(&m)?,
            false,
        )?;
        fs::rename(staging.path(), &folder)?;
        self.open(&folder, trusted)
    }
    pub fn save(&self, name: &str, content: &str, original: Option<&str>) -> Result<()> {
        let file = child_path(&self.prefs.project, name)?;
        ensure!(
            content.len() <= MAX_TEXT && !content.contains('\0'),
            "Source must be UTF-8 text under 1 MiB"
        );
        if original.is_none() || original.is_some_and(|v| content.len() > v.len()) {
            let existing = sources(&self.prefs.project)?;
            let old_size = existing.get(name).map_or(0, String::len);
            ensure!(
                (original.is_some() || existing.len() < 256)
                    && existing.values().map(String::len).sum::<usize>() - old_size + content.len()
                        <= MAX_BUNDLE,
                "Project source limit reached"
            );
            if original.is_none() {
                ensure!(
                    !existing
                        .keys()
                        .any(|n| n.to_lowercase() == name.to_lowercase()),
                    "A file with this name already exists"
                );
            }
        }
        if let Some(old) = original {
            plain(&file)?;
            ensure!(
                read_limited(&file, MAX_TEXT)? == old.as_bytes(),
                "File changed outside Studio. Keep your changes in a new file or reload from disk."
            );
        } else {
            fs::create_dir_all(file.parent().unwrap())?;
        }
        atomic(&file, content.as_bytes(), original.is_some())?;
        Ok(())
    }
    pub fn set_entry(&self, name: &str) -> Result<()> {
        let mut m = self.project()?;
        let file = child_path(&self.prefs.project, name)?;
        plain(&file)?;
        ensure!(
            name.ends_with(".py"),
            "Choose a Python file with a control function"
        );
        m.entry = name.to_owned();
        atomic(
            &self.prefs.project.join("island.json"),
            &serde_json::to_vec_pretty(&m)?,
            true,
        )
    }
    pub fn move_source(&self, old: &str, new: Option<&str>, original: &str) -> Result<()> {
        let project = self.project()?;
        let path = child_path(&self.prefs.project, old)?;
        plain(&path)?;
        let previous = read_limited(&path, MAX_TEXT)?;
        ensure!(
            previous == original.as_bytes(),
            "The file changed outside Studio. Reload it first."
        );
        if let Some(name) = new {
            ensure!(
                old != project.entry || name.ends_with(".py"),
                "The simulation entry must be a Python file"
            );
            self.save(name, original, None)?;
            if project.entry == old {
                self.set_entry(name)?
            }
        } else {
            ensure!(
                old != project.entry,
                "Choose a different simulation entry first."
            );
            let folder = self.prefs.project.join(".island-removed");
            if folder.exists() {
                ensure!(
                    folder.symlink_metadata()?.is_dir(),
                    "Expected a recovery directory"
                );
            } else {
                fs::create_dir(&folder)?;
            }
            let recovery = folder.join(now().to_string()).join(old);
            fs::create_dir_all(recovery.parent().unwrap())?;
            atomic(&recovery, &previous, false)?;
        }
        ensure!(
            read_limited(&path, MAX_TEXT)? == previous,
            "Original changed during operation. Both copies have been kept."
        );
        fs::remove_file(path)?;
        Ok(())
    }
    pub fn data(&self) -> Result<Value> {
        let project = self.project()?;
        let rig: Value = from_file(&self.current_profile()?.join("rig.json"))?;
        let recent: Vec<_> = self
            .prefs
            .recent
            .iter()
            .filter_map(|d| {
                let m = manifest(d).ok()?;
                Some(json!({"path":d,"project":m}))
            })
            .collect();
        Ok(
            json!({"home":self.home,"recovery":self.recovery,"settings":self.prefs,"recent":recent,"project":project,
           "files":sources(&self.prefs.project)?,"profiles":self.profiles()?,"rig":rig,"trusted":self.trusted,
           "interpreter":self.python()}),
        )
    }
    pub fn records(&self) -> Result<Vec<Record>> {
        let mut result = vec![];
        for e in fs::read_dir(self.home.join("Programs"))? {
            let entry = e?;
            if entry.path().extension().is_none_or(|v| v != "islandpkg")
                || !entry.file_type()?.is_file()
            {
                continue;
            }
            let bytes = read_limited(&entry.path(), MAX_BUNDLE)?;
            let b = Bundle::decode(&bytes)?;
            result.push(b.record(b.snapshot.created_ms, bytes.len() as u64))
        }
        result.sort_by_key(|r| std::cmp::Reverse(r.stored_ms));
        Ok(result)
    }
    pub fn package(&self, id: &str) -> Result<Bundle> {
        ensure!(valid_digest(id), "Choose a valid version");
        let data = read_limited(
            &self.home.join("Programs").join(format!("{id}.islandpkg")),
            MAX_BUNDLE,
        )?;
        let bundle = Bundle::decode(&data)?;
        ensure!(
            bundle.digest == id,
            "Package does not match requested version"
        );
        Ok(bundle)
    }
    pub fn publish(&self, name: &str, entry: &str) -> Result<Record> {
        label(name)?;
        let m = self.project()?;
        let files = sources(&self.prefs.project)?;
        let versions = self.records()?;
        let last = versions
            .iter()
            .filter(|v| v.name.eq_ignore_ascii_case(name))
            .max_by_key(|v| v.version);
        if let Some(v) = last {
            ensure!(
                v.profile == m.profile && v.revision == m.revision && v.name == name,
                "This name belongs to another profile or uses different capitalization"
            );
        }
        let version = last
            .map_or(Some(1), |x| x.version.checked_add(1))
            .context("Version limit reached")?;
        let b = Bundle::new(Snapshot {
            schema: 1,
            name: name.into(),
            version,
            profile: m.profile,
            revision: m.revision,
            created_ms: now(),
            entry: entry.into(),
            files,
        })?;
        self.save_bundle(b)
    }
    pub fn save_bundle(&self, b: Bundle) -> Result<Record> {
        b.verify()?;
        ensure!(
            {
                let p = profile(&self.profile_path(&b.snapshot.profile)?)?;
                p.version == b.snapshot.revision || p.supersedes.contains(&b.snapshot.revision)
            },
            "Profile does not match"
        );
        ensure!(
            !self
                .records()?
                .iter()
                .any(|r| r.name.eq_ignore_ascii_case(&b.snapshot.name)
                    && r.version == b.snapshot.version),
            "That version is already in the library"
        );
        let dir = tempfile::tempdir()?;
        materialize(dir.path(), &b.snapshot.files)?;
        let check = super::python_tool(&self.python())
            .arg(self.resources.join("python/worker.py"))
            .arg("check")
            .current_dir(dir.path())
            .env_remove("ISLAND_TASK")
            .output()
            .context("Could not run Python. Check Settings.")?;
        ensure!(
            check.status.success(),
            "Python syntax check failed.\n{}",
            String::from_utf8_lossy(&check.stderr)
        );
        let bytes = serde_json::to_vec(&b)?;
        atomic(
            &self
                .home
                .join("Programs")
                .join(format!("{}.islandpkg", b.digest)),
            &bytes,
            false,
        )?;
        Ok(b.record(b.snapshot.created_ms, bytes.len() as u64))
    }
}
