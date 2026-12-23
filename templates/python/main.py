"""Your program. Press Run to see it on the robot."""


def program(robot):
    robot.say("Hello, I am", robot.name)
    robot.wait(1)
    robot.move("left shoulder roll", -60)
    robot.move("left shoulder roll", 0)
