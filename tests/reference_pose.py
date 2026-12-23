"""Independent forward-kinematics oracle for the desktop rig. Uses no hardware."""

import json
from pathlib import Path

import mujoco as mj
import numpy as np

profile = Path("profiles/luma-1")
model = mj.MjModel.from_xml_path(str(profile / "model.xml"))
data = mj.MjData(model)
cases = []
rng = np.random.default_rng(47)
for _ in range(4):
    data.qpos[:3] = rng.uniform(-1, 1, size=3)
    qwxyz = rng.normal(size=4)
    data.qpos[3:7] = qwxyz / np.linalg.norm(qwxyz)
    data.qpos[7:] = rng.uniform(-0.4, 0.4, size=model.nq - 7)
    mj.mj_forward(model, data)
    cases.append(
        {
            "position": data.qpos[:3].tolist(),
            "orientation": data.qpos[3:7].tolist(),
            "angles": data.qpos[7:].tolist(),
            "anchors": data.xanchor[1:].tolist(),
            "axes": data.xaxis[1:].tolist(),
        }
    )
print(json.dumps(cases))
