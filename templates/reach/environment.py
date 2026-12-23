"""A visible goal shared with the reward function. All scene units are SI."""

import mujoco as mj
from reward import TARGET

BASE_SCENE = "stand"


def configure(spec):
    spec.worldbody.add_geom(
        name="scene_wrist_goal",
        type=mj.mjtGeom.mjGEOM_SPHERE,
        pos=TARGET.tolist(),
        size=[0.028, 0, 0],
        rgba=[0.01, 0.67, 0.58, 0.75],
        contype=0,
        conaffinity=0,
    )
