"""Set simulated controls here. The initial controller sends zero input."""


def control(model, data):
    data.ctrl[:] = 0.0
