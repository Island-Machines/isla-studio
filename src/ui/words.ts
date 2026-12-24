// What the code editor suggests.
export type Word = [name: string, goesIn: string, about: string]

export const arduino: Word[] = [
  ['pinMode', 'pinMode(${1:pin}, ${2:OUTPUT});', 'Makes a pin an OUTPUT, an INPUT or an INPUT_PULLUP'],
  ['digitalWrite', 'digitalWrite(${1:pin}, ${2:HIGH});', 'Turns a pin on (HIGH) or off (LOW)'],
  ['digitalRead', 'digitalRead(${1:pin})', 'HIGH or LOW, whatever is on the pin'],
  ['analogWrite', 'analogWrite(${1:pin}, ${2:128});', 'Dims a pin with PWM, from 0 to 255'],
  ['analogRead', 'analogRead(${1:A0})', 'Measures a voltage. 0 to 1023 on an Uno'],
  ['delay', 'delay(${1:1000});', 'Waits. The number is in thousandths of a second'],
  ['delayMicroseconds', 'delayMicroseconds(${1:10});', 'Waits. The number is in millionths of a second'],
  ['millis', 'millis()', 'Thousandths of a second since the start'],
  ['micros', 'micros()', 'Millionths of a second since the start'],
  ['tone', 'tone(${1:pin}, ${2:440});', 'Starts a tone. The second number is its pitch in Hz'],
  ['noTone', 'noTone(${1:pin});', 'Stops the tone'],
  ['pulseIn', 'pulseIn(${1:pin}, HIGH)', 'Measures how long a pulse lasts, in millionths of a second'],
  [
    'map',
    'map(${1:value}, ${2:0}, ${3:1023}, ${4:0}, ${5:180})',
    'Changes a number from one range to another',
  ],
  ['constrain', 'constrain(${1:value}, ${2:0}, ${3:100})', 'Keeps a number between two others'],
  ['random', 'random(${1:1}, ${2:7})', 'A random number. The second limit is never reached'],
  ['Serial.begin', 'Serial.begin(115200);', 'Opens the console. Belongs in setup()'],
  ['Serial.println', 'Serial.println(${1:value});', 'Writes one line to the console'],
  ['Serial.print', 'Serial.print(${1:value});', 'Writes to the console and stays on the line'],
  ['Serial.available', 'Serial.available()', 'How many letters typed in the console wait to be read'],
  ['Serial.readStringUntil', "Serial.readStringUntil('\\n')", 'The next line typed in the console'],
  ['Serial.parseFloat', 'Serial.parseFloat()', 'The next number typed in the console'],
  [
    'plot',
    'Serial.print("${1:name}:");\nSerial.println(${2:value});',
    'Draws a value in the plotter: name:value',
  ],
  ['for', 'for (int ${1:i} = 0; ${1:i} < ${2:10}; ${1:i}++) {\n  $0\n}', 'Repeats a number of times'],
  ['while', 'while (${1:true}) {\n  $0\n}', 'Repeats as long as something is true'],
  ['if', 'if (${1:true}) {\n  $0\n}', 'Does something only when it is true'],
  ['function', 'void ${1:name}() {\n  $0\n}', 'Your own function'],
]
/** What the things from popular libraries can do */
export const arduinoKinds: Record<string, Word[]> = {
  Servo: [
    ['attach', 'attach(${1:pin});', 'Says which pin the servo is on. Belongs in setup()'],
    ['write', 'write(${1:90});', 'Turns to an angle from 0 to 180'],
    ['writeMicroseconds', 'writeMicroseconds(${1:1500});', 'Sets the length of the pulse, about 544 to 2400'],
    ['read', 'read()', 'The angle it was told last'],
    ['detach', 'detach();', 'Lets the servo go, so that it turns freely'],
  ],
  LiquidCrystal_I2C: [
    ['init', 'init();', 'Wakes the screen. Belongs in setup()'],
    ['backlight', 'backlight();', 'Switches the light behind the letters on'],
    ['setCursor', 'setCursor(${1:column}, ${2:row});', 'Where the next letter goes. Both count from 0'],
    ['print', 'print(${1:text});', 'Writes text or a number'],
    ['clear', 'clear();', 'Empties the screen'],
  ],
}
export const python: Word[] = [
  ['forever', 'while True:\n    $0', 'Repeats until you press Stop'],
  ['for', 'for ${1:i} in range(${2:10}):\n    $0', 'Repeats a number of times'],
  ['if', 'if ${1:True}:\n    $0', 'Does something only when it is true'],
  ['def', 'def ${1:name}():\n    $0', 'Your own function'],
]

/** Reads from the source of the Python library what it offers, so that the suggestions are always right. */
export function offers(source: string): { words: Word[]; kinds: Record<string, Word[]> } {
  const words: Word[] = []
  const kinds: Record<string, Word[]> = {}
  const makes: Record<string, string> = {}
  const lines = source.split('\n')
  let kind = ''
  lines.forEach((line, i) => {
    const m = /^( {4})?(?:class (\w+)(?:\((\w+)\))?|def (\w+)\((.*)\)):$/.exec(line)
    if (!m) return
    const [, inside, thing, base = '', name = '', takes = ''] = m
    const about = /^\s*"""(.*?)(?:""")?$/.exec(lines[i + 1])?.[1] ?? ''
    // What has a default can be left out, and `self` is not for the reader.
    const needs = takes.split(', ').filter((t) => t && t !== 'self' && !/[=*]/.test(t))
    const gaps = needs.map((t, k) => `\${${k + 1}:${t}}`).join(', ') || (takes.includes('*') ? '$0' : '')
    if (thing) {
      kind = thing
      kinds[kind] = [...(kinds[base] ?? [])]
      makes[kind] = makes[base] ?? ''
      if (thing[0] !== '_') words.push([thing, thing, about])
    } else if (inside && name === '__init__') makes[kind] = gaps
    else if (name[0] !== '_')
      (inside ? kinds[kind] : words).push([
        name,
        lines[i - 1].trim() === '@property' ? name : `${name}(${gaps})`,
        about,
      ])
  })
  return { words: words.map(([n, goesIn, a]) => [n, n in makes ? `${n}(${makes[n]})` : goesIn, a]), kinds }
}
/** What a name stands for in this program: `led = LED(13)` in Python, `Servo arm;` in C++ */
export function kindOf(name: string, code: string) {
  const m = new RegExp(
    `^\\s*(?:${name}\\s*=\\s*(\\w+)\\(|(?:static |const )*(\\w+)\\s+(?:\\w+\\s*,\\s*)*${name}\\s*[;(=,])`,
    'm',
  ).exec(code)
  return m?.[1] ?? m?.[2] ?? ''
}
