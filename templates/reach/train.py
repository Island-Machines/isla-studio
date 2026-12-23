"""Cross-entropy search over two simulated arm targets."""

import json
from pathlib import Path

import island
import mujoco as mj
import numpy as np
from reward import score

model = island.model()
data = mj.MjData(model)
policy = json.loads(Path("policy.json").read_text())
indices = [model.actuator(name).id for name in policy]
mean = np.array(list(policy.values()))
scale = np.full(len(mean), 0.4)
steps = int(island.params.get("steps", 12))
batch = int(island.params.get("batch", 10))
rng = np.random.default_rng(island.params.get("seed", 7))
best = -np.inf


def rollout(angles):
    mj.mj_resetData(model, data)
    data.ctrl[indices] = angles
    mj.mj_step(model, data, nstep=round(0.65 / model.opt.timestep))
    return score(model, data)


for step in range(1, steps + 1):
    samples = np.clip(rng.normal(mean, scale, (batch, len(mean))), -1.4, 1.4)
    samples[0] = mean
    scores = np.array([rollout(a) for a in samples])
    elite = samples[np.argsort(scores)[-max(2, batch // 4) :]]
    mean = elite.mean(axis=0)
    scale = elite.std(axis=0) + 0.02
    if scores.max() > best:
        best = float(scores.max())
        island.checkpoint(dict(zip(policy, samples[scores.argmax()].tolist())), step)
    island.report(step, steps, best_reward=best, mean_reward=scores.mean())
    print(f"Generation {step}   Best reward {best:.5f}")
