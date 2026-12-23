"""Reward policies that bring the left wrist close to the target."""

import numpy as np

TARGET = np.array([0.248, -0.230, 0.755])


def score(model, data):
    wrist = data.xanchor[model.joint("wrist_pitch_left").id]
    distance = float(np.linalg.norm(wrist - TARGET))
    return -distance
