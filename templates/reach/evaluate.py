"""Evaluate the project's current policy with its actual controller."""

import island
import mujoco as mj
from controller import control
from reward import score

model = island.model()
data = mj.MjData(model)
steps = 120
for step in range(1, steps + 1):
    control(model, data)
    mj.mj_step(model, data, nstep=round(0.01 / model.opt.timestep))
    island.report(step, steps, reward=score(model, data), contacts=data.ncon)
print(f"Final reward {score(model, data):.5f}")
