"""Translate a bounded subset of Python syntax into a simulation plan.

Only the operations below have meaning. No Python bytecode, names from the
process, external input or user-selected functions enter the simulator.
"""

from __future__ import annotations

import ast
import math
import operator
import re
from dataclasses import dataclass

OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}
COMPARE = {ast.Lt: operator.lt, ast.Gt: operator.gt, ast.LtE: operator.le, ast.GtE: operator.ge, ast.Eq: operator.eq, ast.NotEq: operator.ne}
RESERVED = {"heading", "velocity", "move", "pose", "wait", "drive", "home", "jump", "log", "position", "foot_load", "distance", "tilt", "elapsed", "range"}


@dataclass
class Plan:
    instructions: list[dict]
    duration_ms: int
    steps: list[dict] | None


def fail(node, reason):
    raise ValueError(f"Line {node.lineno} · {reason}")


def name(node):
    if not isinstance(node, ast.Name):
        fail(node, "Use a single name, such as speed.")
    return node.id


def string(node):
    if not isinstance(node, ast.Constant) or type(node.value) is not str:
        fail(node, 'Put the name in quotes, like "elbow".')
    return node.value


def number(node, scope):
    if isinstance(node, ast.Constant) and type(node.value) in (int, float):
        value = node.value
    elif isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.UAdd, ast.USub)):
        value = number(node.operand, scope) * (-1 if isinstance(node.op, ast.USub) else 1)
    elif isinstance(node, ast.Name) and node.id in scope:
        value = scope[node.id]
    elif isinstance(node, ast.BinOp) and type(node.op) in OPS:
        left, right = number(node.left, scope), number(node.right, scope)
        if isinstance(node.op, ast.Div) and right == 0:
            fail(node, "Cannot divide by zero.")
        value = OPS[type(node.op)](left, right)
    else:
        fail(node, "Use a number, a defined variable or arithmetic with +, -, * and /.")
    if not -100000 <= value <= 100000:
        fail(node, "Choose a finite number between -100000 and 100000.")
    return value


def reading(node, caps):
    if not isinstance(node, ast.Call) or node.keywords:
        fail(node, "Choose a sensor from the reference.")
    sensor = name(node.func)
    if sensor == "elapsed" or sensor in ("tilt", "distance", "heading") and not caps["fixed_base"]:
        if not node.args:
            return sensor, None
    if sensor in ("position", "velocity", "foot_load") and len(node.args) == 1:
        key = string(node.args[0])
        if key in caps["feet" if sensor == "foot_load" else "joints"]:
            return sensor, key
    fail(node, "This sensor or joint is unavailable. Choose one listed for this robot.")


def action(node, scope, caps):
    op = name(node.func)
    args = node.args
    if op != "drive" and node.keywords:
        fail(node, "Only drive accepts named speed arguments.")
    if op == "log" and len(args) == 1:
        return dict(action=op, reading=reading(args[0], caps))
    arity = {"move": 3, "pose": 2, "drive": 1, "jump": 1, "wait": 1, "home": 1}
    if op not in arity or len(args) != arity[op]:
        fail(node, "Unknown action or argument count. Choose a command from the reference.")
    seconds = number(args[-1], scope)
    ms = round(seconds * 1000)
    if not 100 <= ms <= 30000 or ms % 20 or not math.isclose(ms, seconds * 1000):
        fail(node, "Use 0.10 to 30 seconds in steps of 0.02.")
    row = dict(action=op, seconds=ms / 1000)
    if op == "wait":
        return row
    if op == "drive":
        limits = caps["commands"] or (caps.get("drive") or {}).get("commands")
        if not limits:
            fail(node, "Choose a two-wheel rover or a policy trained on speed commands to use drive.")
        speeds = {"forward": limits["forward"], "left": [-limits["sideways"], limits["sideways"]], "turn": [-limits["turning"], limits["turning"]]}
        for kw in node.keywords:
            if kw.arg not in speeds or kw.arg in row:
                fail(kw, "Use forward, left or turn once each.")
            val = number(kw.value, scope)
            low, high = speeds[kw.arg]
            if not low <= val <= high:
                fail(kw, f"Use {low} to {high} for {kw.arg} with this controller.")
            row[kw.arg] = val
        return row
    if op == "jump":
        if not caps["jump_seconds"] or seconds < caps["jump_seconds"]:
            fail(node, "Choose a jumping policy and allow at least its full jump duration.")
        return row
    if caps["policy"]:
        fail(node, "Choose Joint positions to set individual joints. A policy controls its own motors.")
    if op == "home":
        if caps.get("drive") and all(j.get("wheel") for j in caps["joints"].values()):
            fail(node, "Use wait to stop the wheels. They have no home position.")
        return row
    if op == "pose":
        targets = args[0]
        if not isinstance(targets, ast.Dict) or not targets.keys or None in targets.keys:
            fail(node, 'Use a joint dictionary, like pose({"elbow": 10}, 1).')
        pairs = zip(targets.keys, targets.values, strict=True)
    else:
        pairs = [(args[0], args[1])]
    values = {}
    for key, value in pairs:
        joint, target = string(key), number(value, scope)
        limits = caps["joints"].get(joint)
        if not limits or joint in values:
            fail(key, "Choose an available motor once per pose.")
        if limits.get("wheel"):
            fail(key, "Use drive to turn the wheels.")
        if not limits["low"] <= target <= limits["high"]:
            fail(value, f"{joint} accepts {limits['low']} to {limits['high']} {limits['unit']}.")
        values[joint] = target
    if op == "move":
        return dict(row, joint=joint, target=target)
    return dict(row, targets=values)


def plan(code: str, caps: dict) -> Plan:
    """Expand bounded loops and check both sides of every decision before motion."""
    if not isinstance(code, str) or len(code) > 8192 or len(code.encode()) > 8192 or len(code.splitlines()) > 200:
        raise ValueError("Line 1 · Keep a program within 8 KiB and 200 lines.")
    # Limit nesting and expression chains before asking the Python parser to build a tree.
    if len(re.findall(r"[+*/%&|^~<>=@(.\[{-]", code)) > 768:
        raise ValueError("Line 1 · Simplify this program or split it into smaller examples.")
    try:
        tree = ast.parse(code)
    except SyntaxError as e:
        raise ValueError(f"Line {e.lineno or 1} · {e.msg}.") from None
    except (ValueError, RecursionError, OverflowError):
        raise ValueError("Line 1 · Check the text and simplify nested expressions.") from None
    if not tree.body or sum(1 for _ in ast.walk(tree)) > 2048:
        raise ValueError("Line 1 · Start with a short program, such as wait(1).")
    # Comments, loops, expressions and conditions always keep their original source.
    simple = "#" not in code and all(
        isinstance(n, (ast.Module, ast.Expr, ast.Call, ast.Dict, ast.Load, ast.Name, ast.Constant, ast.keyword, ast.UnaryOp, ast.USub, ast.UAdd))
        for n in ast.walk(tree)
    )
    count = 0

    def block(lines, scope, depth=0):
        nonlocal count
        rows = []
        longest = shortest = 0
        for stmt in lines:
            count += 1
            if count > 160 or depth > 5:
                fail(stmt, "Use at most 160 expanded statements and five levels of nesting.")
            if isinstance(stmt, ast.Expr) and isinstance(stmt.value, ast.Call):
                row = action(stmt.value, scope, caps)
                rows.append(dict(row, line=stmt.lineno))
                high = low = round(row.get("seconds", 0) * 1000)
            elif isinstance(stmt, ast.If):
                test = stmt.test
                if not isinstance(test, ast.Compare) or len(test.ops) != 1 or type(test.ops[0]) not in COMPARE:
                    fail(stmt, "Compare one sensor with a number, like if tilt() < 10.")
                sensor = reading(test.left, caps)
                threshold = number(test.comparators[0], scope)
                yes, a, b = block(stmt.body, scope.copy(), depth + 1)
                no, c, d = block(stmt.orelse, scope.copy(), depth + 1)
                rows.append(dict(action="if", line=stmt.lineno, reading=sensor, test=COMPARE[type(test.ops[0])], limit=threshold, yes=yes, no=no))
                low, high = min(a, c), max(b, d)
            elif isinstance(stmt, ast.For):
                it = stmt.iter
                if stmt.orelse or not isinstance(it, ast.Call) or name(it.func) != "range" or len(it.args) != 1 or it.keywords:
                    fail(stmt, "Use for i in range(3) to repeat a sequence.")
                times = number(it.args[0], scope)
                var = name(stmt.target)
                if type(times) is not int or not 1 <= times <= 12 or var in RESERVED or var in scope:
                    fail(stmt, "Use a new counter name and repeat 1 to 12 times.")
                high = low = 0
                for i in range(times):
                    part, a, b = block(stmt.body, {**scope, var: i}, depth + 1)
                    rows.extend(part)
                    low += a
                    high += b
            elif isinstance(stmt, ast.Assign) and len(stmt.targets) == 1:
                var = name(stmt.targets[0])
                if var in RESERVED or var in scope:
                    fail(stmt, "Use a new name for each numeric constant.")
                scope[var] = number(stmt.value, scope)
                continue
            else:
                fail(stmt, "Use motion commands, numeric constants, for loops or sensor decisions.")
            longest += high
            shortest += low
            if longest > 30000:
                fail(stmt, "Shorten this program to at most 30 seconds per path.")
        return rows, shortest, longest

    rows, minimum, maximum = block(tree.body, {})
    if not minimum:
        fail(tree.body[0], "Every path needs a timed action. Add wait(0.2) or an else branch.")
    steps = [{k: v for k, v in r.items() if k != "line"} for r in rows] if simple and all(r["action"] != "log" for r in rows) else None
    return Plan(rows, maximum, steps)
