// Lets you hear the buzzer of the simulated board.
import { onFrame } from './sim.ts'
import { get, usesOf, useStore } from './store.ts'

let player: { audio: AudioContext; tone: OscillatorNode; volume: GainNode } | undefined
let now = 0
function play(hertz: number) {
  if (hertz === now) return
  now = hertz
  if (!player) {
    const audio = new AudioContext()
    const [tone, volume] = [audio.createOscillator(), audio.createGain()]
    tone.type = 'square'
    volume.gain.value = 0
    tone.connect(volume).connect(audio.destination)
    tone.start()
    player = { audio, tone, volume }
  }
  const { audio, tone, volume } = player
  if (hertz) tone.frequency.setValueAtTime(Math.min(hertz, 15_000), audio.currentTime)
  // A short ramp instead of a jump, because a jump clicks.
  volume.gain.setTargetAtTime(hertz ? 0.04 : 0, audio.currentTime, 0.004)
}
onFrame.add((f) => {
  const s = get()
  const loud = s.sound
    ? usesOf(s).find((u) => s.all.parts[u.part]?.kind === 'sound' && f.parts[u.id]?.value)
    : undefined
  play(loud ? f.parts[loud.id].value : 0)
})
// The world is gone, or the sound was switched off.
useStore.subscribe((s) => (!s.frame || !s.sound) && now && play(0))
