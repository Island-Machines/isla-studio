"""Balance and stepping: sensors in, nine motor positions out, every 2 ms.

NumPy only and no hardware access, so it can be tested and studied without a robot. Every angle is the true CAD joint
angle in degrees."""

import math

import numpy as np

CODES = (
    "L4",
    "L3",
    "L2",
    "L5",
    "R4",
    "R3",
    "R2",
    "R5",
    "L1",
)  # hip pitch, roll, yaw, knee; left, right; waist

DPT = 360 / 36.0184  # joint degrees per motor turn

DT, SUB = 0.002, 10  # servo tick; networks run every SUB ticks

PERIOD, SCALE, CLIP, ALPHA, LAGS = 0.80, math.degrees(0.25), 5.0, 0.125, (1, 2, 3, 5)

LO = np.array([-45, -30, -45, -30, -127, -30, -45, -126, -35.0])

HI = np.array([127, 30, 45, 126, 45, 30, 45, 30, 35.0])

WEIGHT, KT = 27 * 9.81, 2.98  # newtons; newton metres at the joint per ampere

HOME = (
    22,
    20,
    12,
)  # the walking network stands and walks in the remembered stand: hips, knees and lean this much further bent than it was trained

WIDE = 2.5  # degrees each foot is set down further out before rising. The hip rolls give about 5 degrees either way: set down closer (219 mm, 1223_194204) the load pushes them inward and it sinks into the chain, before the good walk (234 mm, 1223_153636) it pushed them outward

LEGS, FEET = (
    ("rise", "pose", "sit"),
    ("stand", "walk"),
)  # phases balanced by the get-up network, by the walking network


def smooth(u):
    u = min(1.0, max(0.0, u))
    return u * u * u * (10 + u * (6 * u - 15))


def ramp(u, edge=0.18):
    """0..1 at nearly constant speed, with rounded ends"""
    u = min(1.0, max(0.0, u))
    v = 1 / (1 - edge)
    f = lambda x: v * (x - edge / math.pi * math.sin(math.pi * x / edge)) / 2
    return f(u) if u < edge else 1 - f(1 - u) if u > 1 - edge else v * (u - edge / 2)


class Policy:
    def __init__(self, path):
        z = np.load(path)
        n = int(z["layers"])
        self.W = [z[f"w{i}"] for i in range(n)]
        self.B = [z[f"b{i}"] for i in range(n)]
        self.mean, self.std, self.default = (
            z["mean"],
            z["std"],
            np.degrees(z["default"]),
        )

    def __call__(self, obs):
        x = np.clip((obs - self.mean) / self.std, -10, 10).astype(np.float32)
        for w, b in zip(self.W[:-1], self.B[:-1]):
            x = x @ w + b
            x = np.where(x > 0, x, np.expm1(np.minimum(x, 0)))
        return np.clip(x @ self.W[-1] + self.B[-1], -CLIP, CLIP).astype(np.float32)


class KneeLimit:
    """The drives ignore the current limit they are sent (firmware 0.5.1), so keep the order where their own control law cannot ask for more than `amps`.
    Current = KV * (KP * (order - x) - v) + integrator, in motor turns; the drives report it with the opposite sign."""

    KP, KV, KI = 12.0, 2.02, 4.03  # per second; A per turn/s; A/s per turn/s

    def __init__(self, amps):
        self.amps, self.integ, self.t, self.seen, self.u = amps, 0.0, None, 0.0, 0.0

    def __call__(self, now, order, x, v, iq=None, iq_time=0.0):
        """x, v: latest position and speed; iq: latest set current the drive reported, which keeps the estimate of its integrator honest"""
        if self.t is not None:
            e = self.KP * (self.u - x) - v
            if iq is not None and iq_time > self.seen:
                self.seen = iq_time
                self.integ += 0.3 * (-iq - self.KV * e - self.integ)
            self.integ = min(
                self.amps,
                max(-self.amps, self.integ + self.KI * e * min(0.05, now - self.t)),
            )
        mid, half = (
            x + (v - self.integ / self.KV) / self.KP,
            self.amps / self.KV / self.KP,
        )
        self.t, self.u = now, min(mid + half, max(mid - half, order))
        return self.u


class Controller:
    """tick() every 2 ms with the latest sensors; returns nine motor positions in turns (order CODES)"""

    W1, GATE = (
        0.0,
        (0.25, 0.65),
    )  # share of the body weight on the legs where balancing starts and where it has full say
    NAMES = (
        "left toe out",
        "right toe out",
        "waist",
        "foot width mm",
        "left foot ahead mm",
        "roll",
        "lean",
        "shin",
        "weight ahead of ankles mm",
        "knee load N m",
    )

    def __init__(self, walk_net, rise_net, shape, zero_deg, turns, still_net=None):
        """still_net: stands until the first step (the quietest one on the real robot). The walking network keeps holding afterwards: it can also stand against a tight chain, still_net cannot"""
        self.snet, self.mix, self.steer, self.period = (
            still_net,
            0.0,
            0.0,
            PERIOD,
        )  # period: seconds for a left and a right step
        self.wnet, self.rnet, (dh, dk, self.tilt) = walk_net, rise_net, HOME
        self.nom = walk_net.default + [dh, 0, 0, dk, -dh, 0, 0, -dk, 0]
        self.zero = np.asarray(zero_deg, float)
        self.q0 = self.zero - np.asarray(turns, float) * DPT
        self.q = self.q0.copy()
        self.ref = self.q0.copy()
        self.out = self.q0.copy()
        self.om = np.zeros(9)
        self.kn, self.hp, self.cx = (
            np.asarray(shape[k], float) for k in ("knee", "hip", "coef")
        )
        self.phase, self.t, self.n, self.b, self.why, self.bad, self.lost = (
            "hold",
            0.0,
            0,
            0.0,
            "",
            0,
            0.0,
        )
        self.soft, self.sw, self.raw, self.mid, self.kmid, self.k2 = (
            1.0,
            0.0,
            self.q0.copy(),
            self.q0.copy(),
            None,
            0.0,
        )  # soft: strength of the fast part of the balance orders while standing
        self.wact, self.ract = np.zeros(9, np.float32), np.zeros(9, np.float32)
        self.whist = self.rhist = None
        self.push = self.back_t = (
            0.0  # push: knee current of the foot that presses hardest, A
        )
        (
            self.clock,
            self.on,
            self.want,
            self.cmd,
            self.goal,
            self.heading,
            self.until,
        ) = (
            0.0,
            False,
            False,
            np.zeros(3),
            np.zeros(3),
            0.0,
            math.inf,
        )
        self.k0 = self.k1 = 14.0
        self.T, self.fade, self.off0, self.kref, self.krate, self.w0, self.hp_now = (
            1.0,
            0.55,
            np.zeros(9),
            14.0,
            0.0,
            0.0,
            0.0,
        )
        (
            self.ema,
            self.ema2,
            self.shin,
            self.start,
            self.off1,
            self.stop,
            self.share,
            self.gate,
            self.amps,
            self.track,
        ) = None, 0.0, 0.0, self.q0.copy(), np.zeros(9), False, 1.0, 1.0, None, None

    # ---- requests -------------------------------------------------------------------------------------------------
    def _path(self, knee):
        h = float(np.interp(knee, self.kn, self.hp))
        return np.array([h, 0, 0, knee, -h, 0, 0, -knee, 0.0])

    def _go(self, phase, to, rate, lead):
        """to: a knee angle on the usual path, or nine joint angles to stop at"""
        to = self._path(to) if np.ndim(to) == 0 else np.asarray(to, float)
        self.phase, self.t = phase, -lead
        self.k0 = float((self.q[3] - self.q[7]) / 2)
        self.k1 = float((to[3] - to[7]) / 2)
        self.T = abs(self.k1 - self.k0) / rate + 1.0
        self.off0 = self.q - self._path(self.k0)
        self.off1 = to - self._path(self.k1)
        self.stop = bool(np.abs(self.off1).max() > 0.01)
        self.fade = 0.55 if phase == "rise" else 0.30
        self.rhist = None
        self.ract[:] = 0
        self.lost = 0.0
        self.gate = self.share = (
            0.0 if phase == "rise" and self.amps is not None else 1.0
        )
        self._reference()

    def rise(self, to=14.0, rate=8.0):
        self._go("rise", to, rate, 0.6)

    @staticmethod
    def _below(th, sh):
        """how far the ankles are below the hips"""
        return (
            0.1594 * np.cos(th)
            - 0.0139 * np.sin(th)
            + 0.1893 * np.cos(sh)
            - 0.0507 * np.sin(sh)
        )

    def chain(self):
        """how much shorter than in center() the legs must stay so that the feet only just touch: the unpowered robot hangs with both soles on the floor, so its own legs show how high the chain holds it"""
        h, k, lean = (
            np.array([self.q[0], -self.q[4]]),
            np.array([self.q[3], -self.q[7]]),
            -self.euler[1],
        )
        return (
            float(
                np.clip(
                    0.244
                    - self._below(
                        np.radians(h - lean), np.radians(k - h + lean)
                    ).mean(),
                    -0.045,
                    0.01,
                )
            )
            + 0.003
        )

    def center(self, to, short=0.0):
        """in the chain: both legs side by side, bent so that the ankles are where they were in the four good stand-ups at whatever lean the robot hangs now: 28 mm ahead of its weight and 244 mm below the hips (less `short`), so that the feet only just touch; hip rolls, hip yaws and waist as in pose `to`"""
        lean = math.radians(-self.euler[1])
        g = np.array([(h, k) for h in range(50, 101) for k in range(40, 96)], float)
        th, sh = np.radians(g[:, 0]) - lean, np.radians(g[:, 1] - g[:, 0]) + lean
        one = np.ones(len(g))
        below = self._below(th, sh)
        weight = self.cx @ np.array(
            [
                math.sin(lean) * one,
                math.cos(lean) * one,
                np.sin(th),
                np.cos(th),
                np.sin(sh),
                np.cos(sh),
            ]
        )
        h, k = g[int(np.argmin((weight + 0.028) ** 2 + (below - 0.244 + short) ** 2))]
        self.start, self.phase, self.t = self.out.copy(), "center", 0.0
        self.ref = np.array(
            [h, to[1] - WIDE, to[2], k, -h, to[5] + WIDE, to[6], -k, to[8]]
        )

    def follow(self, t, turns, lean):
        """repeat a recorded stand-up from wherever the legs hang now: motor positions as they were sent, the hips trimming the torso to the recorded lean"""
        self.track = (
            np.asarray(t, float),
            self.zero - np.asarray(turns, float) * DPT,
            np.asarray(lean, float),
        )
        self.phase, self.t, self.T, self.stop, self.gate, self.trim, self.w0 = (
            "rise",
            0.0,
            t[-1],
            True,
            0.0,
            0.0,
            0.0,
        )
        self.off0 = self.q - self.track[1][0]
        self.lean0 = -self.euler[1] - lean[0]
        self._reference()

    def ready(self):
        """from the pose we were told to stop at, over to the walking stance"""
        if self.phase == "pose":
            self.phase, self.t, self.mix = "stand", 0.0, 0.0

    def back(self, to, rate=8.0):
        """from the walking stance down to pose `to`, balanced by the get-up network, and stay there"""
        self.want = self.on = False
        self._go("sit", to, rate, 1.2)

    def sit(self, knee, rate=8.0):
        self.want = False
        self._go("sit", knee, rate, 1.2)

    def walk(self, speed, seconds, turn=0.0):
        if self.phase != "stand":
            raise ValueError("not standing")
        self.phase, self.t, self.want, self.until = "walk", 0.0, True, seconds
        self.goal[:] = speed, 0, turn
        self.heading, self.steer = self.yaw, 0.0

    def halt(self):
        """stop walking: step in place for a moment, then plant both feet"""
        if self.phase == "walk":
            self.until = min(self.until, self.t)

    def fold(self, why):
        """something is wrong: go soft where we are, then fold the legs slowly. Never cut the motors in mid-air."""
        if self.phase not in ("freeze", "fold", "rest"):
            self.why, self.phase, self.t, self.start, self.want, self.on = (
                why,
                "freeze",
                0.0,
                self.out.copy(),
                False,
                False,
            )

    # ---- what the robot knows about itself ------------------------------------------------------------------------
    def stance(self):
        """foot placement and posture from the robot's own sensors, in the order of NAMES"""
        q, c, lean = self.q, self.cx, -self.euler[1]
        h, k = np.array([q[0], -q[4]]), np.array([q[3], -q[7]])
        th, sh = np.radians(h - lean), np.radians(k - h + lean)
        ahead = (
            0.1594 * np.sin(th)
            + 0.0139 * np.cos(th)
            - 0.1893 * np.sin(sh)
            - 0.0507 * np.cos(sh)
        )
        a = np.array([math.radians(lean), th.mean(), sh.mean()])
        com = float(np.stack([np.sin(a), np.cos(a)], 1).ravel() @ c)
        width = (
            0.215
            - 0.42 * math.sin(math.radians(q[1]))
            + 0.42 * math.sin(math.radians(q[5]))
        )
        return np.array(
            [
                q[2],
                -q[6],
                q[8],
                1e3 * width,
                1e3 * (ahead[0] - ahead[1]),
                self.euler[0],
                lean,
                math.degrees(sh.mean()),
                1e3 * com,
                WEIGHT / 2 * (0.0507 - com),
            ]
        )

    def faults(self):
        """empty when the stance is good enough to walk from"""
        s, out = self.ema, []
        sway = math.sqrt(max(0.0, self.ema2))
        for i, lim, txt in (
            (0, 6, "left foot turned"),
            (1, 6, "right foot turned"),
            (2, 5, "waist twisted"),
            (5, 6, "leaning sideways"),
            (7, 12, "shins tilted"),
        ):
            if abs(s[i]) > lim:
                out.append(f"{txt} {s[i]:+.1f} deg")
        if abs(s[4]) > 30:
            out.append(f"feet staggered {s[4]:+.0f} mm")
        if not 180 < s[3] < 320:
            out.append(f"feet {s[3]:.0f} mm apart")
        if sway > 0.22:
            out.append(f"swaying {sway:.2f} rad/s")
        return out

    def _watch(self, lean):
        r, ph = abs(self.euler[0]), self.phase
        legs = ph in LEGS
        over = lean - (self.hp_now - self.kref)
        if ph in ("stand", "walk"):
            bad = (
                "tipping sideways"
                if r > 15
                else "tipping forward"
                if lean > 36
                else "tipping back"
                if lean < -14
                else ""
            )
        elif legs:
            bad = (
                "tipping sideways"
                if r > 15
                else "tipping forward"
                if over > 27 or self.shin > 21
                else ""
            )
        else:
            bad = ""
        self.bad = self.bad + 1 if bad else 0
        self.lost = self.lost + DT if legs and not -14 < self.shin < 16 else 0.0
        self.back_t = (
            self.back_t + DT if ph == "rise" and self.shin < -5 else 0.0
        )  # never happened in the four good rises, within 1.6 s in both failed ones
        if self.bad >= 5:
            self.fold(bad)
        elif self.back_t > 0.3:
            self.fold("tipping back while rising")
        elif self.lost > (12 if ph == "rise" else 4):
            self.fold(
                "resting on the chain"
            )  # when sitting that is the goal, so just finish the descent

    # ---- one servo tick --------------------------------------------------------------------------------------------
    def _reference(self):
        if self.track is not None:
            tt, Q, L = self.track
            w = 1 - smooth(self.t / 3)
            err = -self.euler[1] - np.interp(self.t, tt, L) - self.lean0 * w
            if self.t > 3:
                self.trim = float(np.clip(self.trim + 0.2 * err * DT, -6, 6))
            self.ref = (
                np.array([np.interp(self.t, tt, Q[:, i]) for i in range(9)])
                + self.off0 * w
            )
            d = self.trim + (0.15 * float(np.clip(err, -6, 6)) if self.t > 3 else 0.0)
            self.ref[0] -= d
            self.ref[4] += d
            self.kref, self.hp_now, self.krate = (
                (self.ref[3] - self.ref[7]) / 2,
                (self.ref[0] - self.ref[4]) / 2,
                0.0,
            )
            return
        u = ramp(self.t / self.T)
        k = self.k0 + (self.k1 - self.k0) * u
        self.krate = (
            self.k0 + (self.k1 - self.k0) * ramp((self.t + 0.05) / self.T) - k
        ) / 0.05
        w = 1 - smooth(self.t / (self.T * self.fade))
        self.w0 = max(w, self.W1) if self.stop else w
        p = self._path(k)
        self.ref = np.clip(
            p + self.off0 * w + self.off1 * (1 - w),
            [-20, -18, -35, -3, -126, -18, -35, -114, -30],
            [126, 18, 35, 114, 20, 18, 35, 3, 30],
        )
        self.kref, self.hp_now = k, (self.ref[0] - self.ref[4]) / 2

    def tick(self, turns, vel, euler, gyro, amps=None):
        self.q = self.zero - np.asarray(turns, float) * DPT
        self.om = -np.asarray(vel, float) * DPT
        self.euler, self.gyro = euler, gyro
        self.amps = amps
        self.yaw = math.radians(euler[2] + self.q[8])
        lean = -euler[1]
        self.shin = (self.q[3] - self.q[7] - self.q[0] + self.q[4]) / 2 + lean
        if (
            self.phase in LEGS
        ):  # off balance: slow down and let the network catch it before going on
            self.t += DT * (
                min(1.0, max(0.25, min((self.shin + 9) / 4, (13 - self.shin) / 4)))
                if 0 < self.t < self.T
                else 1.0
            )
            self._reference()
        else:
            self.t += DT
        self._watch(lean)
        if self.n % SUB == 0:
            self._networks()
        self.n += 1
        ph = self.phase
        if ph in LEGS + FEET:
            self.b += float(np.clip((ph in FEET) - self.b, -DT / 1.2, DT / 1.2))
            a = self.ref + SCALE * self.gate * self.ract
            goal = a + (self.nom + SCALE * self.wact - a) * smooth(self.b)
            if ph == "rise" and self.t > self.T + 0.8 and -7 < self.shin < 9:
                self.phase, self.t = (
                    "pose" if self.stop else "stand",
                    0.0 if not self.stop else self.t,
                )
            elif ph == "sit" and self.t > self.T + 1.0:
                self.phase, self.t = ("pose", self.t) if self.stop else ("rest", 0.0)
            elif ph == "walk":
                if self.t > self.until:
                    self.goal[:] = 0
                if self.t > self.until + 1.2:
                    self.want = False
                if not self.want and not self.on:
                    self.phase, self.t = "stand", 0.0
        elif (
            ph == "freeze"
        ):  # hold where the legs really are, not where they were being sent
            if self.t < 0.15:
                self.ref = self.start + smooth(self.t / 0.15) * (
                    np.clip(self.q, LO, HI) - self.start
                )
            goal = self.ref
            if self.t > 1.5:
                self.phase, self.t, self.start = "fold", 0.0, self.out.copy()
        elif ph == "fold":
            goal = self.start + smooth(self.t / 6) * (self.q0 - self.start)
            if self.t > 6.2:
                self.phase, self.t = "rest", 0.0
        elif ph == "center":
            goal = self.start + smooth(self.t / 2.5) * (self.ref - self.start)
        else:
            goal = self.out  # hold, rest
        # the real legs answer fast orders 1.5 to 1.8 times as strongly as in training, which makes it swing at 2.6 Hz: scale only what is faster than .35 s
        self.raw = self.raw + ALPHA * (np.clip(goal, LO, HI) - self.raw)
        self.mid = self.mid + DT / 0.35 * (self.raw - self.mid)
        self.sw += float(
            np.clip(
                (ph in ("pose", "stand") or ph == "rise" and self.t > self.T / 2)
                - self.sw,
                -DT / 0.5,
                DT / 0.5,
            )
        )
        self.out = self.raw + self.sw * (self.soft - 1) * (self.raw - self.mid)
        k = (self.q[3] - self.q[7]) / 2
        self.kmid = k if self.kmid is None else self.kmid + DT / 0.35 * (k - self.kmid)
        self.k2 += DT * ((k - self.kmid) ** 2 - self.k2)
        return (self.zero - self.out) / DPT

    def swing(self):
        """how far the knees swing to and fro, degrees either way, over the last second or two"""
        return math.sqrt(2 * self.k2)

    def _frame(self, ref, act, tilt=0.0):
        """tilt: sensor readings turned back by this much lean, so that the bent stand looks like the trained one"""
        r, p, a = (
            math.radians(self.euler[0]),
            math.radians(self.euler[1]),
            math.radians(tilt),
        )
        gx, gy, gz = self.gyro
        c, s = math.cos(a), math.sin(a)
        wx, wz, dx, dz = -gx * 0.25, gz * 0.25, -math.sin(p), -math.cos(r) * math.cos(p)
        return np.concatenate(
            [
                [
                    c * wx + s * wz,
                    -gy * 0.25,
                    c * wz - s * wx,
                    c * dx + s * dz,
                    math.sin(r) * math.cos(p),
                    c * dz - s * dx,
                ],
                np.radians(self.q - ref),
                np.radians(self.om) * 0.05,
                act,
            ]
        ).astype(np.float32)

    def _networks(self):
        s = self.stance()
        if (
            self.phase == "rise" and self.gate < 1 and self.track is None
        ):  # hanging in the chain there is nothing to balance: wait until the knees carry the body
            self.share += 0.15 * (
                (self.amps[7] - self.amps[3]) / 2 * KT / max(3.0, s[9]) - self.share
            )
            g0, g1 = self.GATE
            self.gate = max(self.gate, min(1.0, (self.share - g0) / (g1 - g0)))
        w2 = self.gyro[0] ** 2 + self.gyro[1] ** 2
        if self.ema is None:
            self.ema = s.copy()
        self.ema += 0.03 * (s - self.ema)
        self.ema2 += 0.03 * (w2 - self.ema2)
        dt = SUB * DT
        near = (self.clock + dt / self.period * self.on) % 0.5 < 0.06
        self.clock = (self.clock + self.on * dt / self.period) % 1.0
        if self.want and not self.on:
            self.clock, self.on = 0.0, True
        elif self.on and not self.want and near:
            self.on = False
        if self.on:
            self.heading += self.goal[2] * dt
        err = (self.heading + self.steer - self.yaw + math.pi) % (2 * math.pi) - math.pi
        step = np.array([0.4, 0.3]) * dt
        self.cmd[:2] += np.clip(self.goal[:2] - self.cmd[:2], -step, step)
        self.cmd[2] = (
            float(np.clip(self.goal[2] + 1.5 * err, -0.5, 0.5)) if self.on else 0.0
        )
        a = 2 * math.pi * self.clock
        ck = [math.sin(a) * self.on, math.cos(a) * self.on]
        ph = self.phase
        live = ph in LEGS + FEET
        f = self._frame(self.nom, self.wact, self.tilt)
        self.whist = [f] * 6 if self.whist is None else [f] + self.whist[:5]
        r = self._frame(self.ref, self.gate * self.ract)
        self.rhist = [r] * 6 if self.rhist is None else [r] + self.rhist[:5]
        self.mix = 1.0 if self.snet is None else min(1.0, self.mix + self.on * dt / 0.3)
        if live and (ph in FEET or self.b > 0):
            x = np.concatenate(
                [f[:6], self.cmd * [2, 2, 0.25], f[6:33], ck]
                + [self.whist[i] for i in LAGS]
            )
            m = self.mix
            self.wact = (m * self.wnet(x) if m > 0 else 0.0) + (
                (1 - m) * self.snet(x) if m < 1 else 0.0
            )
        else:
            self.wact = np.zeros(9, np.float32)
        self.ract = (
            self.rnet(
                np.concatenate(
                    [
                        r[:6],
                        [(self.kref - 60) / 50, self.krate / 10, self.w0],
                        r[6:33],
                        [0, 0],
                    ]
                    + [self.rhist[i] for i in LAGS]
                )
            )
            if live and (ph in LEGS or self.b < 1)
            else np.zeros(9, np.float32)
        )
