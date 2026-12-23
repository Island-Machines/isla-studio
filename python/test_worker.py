import sys
from pathlib import Path

import mujoco as mj
import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).parent))
import island


@pytest.mark.parametrize("scene", ["stand", "free", "ice"])
def test_profile(monkeypatch, scene):
    monkeypatch.setattr(island, "scene", scene)
    model = island.model()
    data = mj.MjData(model)
    mj.mj_forward(model, data)
    assert data.ncon == 0
    assert (model.nq, model.nu) == (21 if scene == "stand" else 28, 19)
    if scene == "ice":
        assert model.geom("floor").friction[0] == pytest.approx(0.05)
    mj.mj_step(model, data, nstep=500)
    assert data.time == pytest.approx(1)
    assert np.isfinite(data.qpos).all()
    assert not np.any(data.warning.number)


def test_metrics_require_finite_values():
    with pytest.raises(ValueError):
        island.report(1, 3, metric=float("nan"))


def test_metric_contract(monkeypatch, capsys):
    monkeypatch.setattr(island, "output", sys.stdout)
    island.report(np.int64(4), 7, error=0.25)
    assert '"step":4' in capsys.readouterr().out
    for k in [-1, 1.1, True, 2**53]:
        with pytest.raises(ValueError):
            island.report(k, cost=1)
    with pytest.raises(ValueError):
        island.report(1, **{f"k{i}": 0 for i in range(65)})
    with pytest.raises(ValueError):
        island.checkpoint([0, 1], 1)
