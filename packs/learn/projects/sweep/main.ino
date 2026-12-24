// The simulator compiles this and runs the real machine code of the Uno.
#include <Servo.h>

Servo arm;

void setup() {
  Serial.begin(115200);
  arm.attach(9);
}

void loop() {
  for (int angle = 0; angle <= 180; angle += 2) {
    arm.write(angle);
    // Lines such as "angle:90" show up in the Plotter.
    Serial.print("angle:");
    Serial.println(angle);
    delay(15);
  }
  for (int angle = 180; angle >= 0; angle -= 2) {
    arm.write(angle);
    delay(15);
  }
}
