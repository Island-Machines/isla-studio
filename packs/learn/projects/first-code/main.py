from island import *

led = LED(32)

# Every line does what a block did.
for i in range(3):
    led.on()
    wait(0.5)
    led.off()
    wait(0.5)

say("Done")
