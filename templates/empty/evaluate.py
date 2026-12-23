import island
import mujoco as mj
from controller import control

model = island.model()
data = mj.MjData(model)
for step in range(1, 201):
    control(model, data)
    mj.mj_step(model, data, nstep=5)
    island.report(step, 200, contacts=data.ncon, time=data.time)
