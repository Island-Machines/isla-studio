// Collects the values that a program prints for the plotter: "name:value", or plain numbers as in the Arduino IDE.
export interface Series {
  name: string
  times: number[]
  values: number[]
}
const MOST = 4000 // points that each value keeps

export class Plot {
  series: Series[] = []
  /** Goes up with every new value, so that the picture knows when to draw */
  version = 0
  private rest = ''
  clear() {
    this.series = []
    this.rest = ''
    this.version++
  }
  hear(text: string, time: number) {
    const lines = (this.rest + text).split('\n')
    this.rest = lines.pop()!.slice(-500)
    for (const line of lines) for (const [name, value] of read(line)) this.add(name, value, time)
  }
  private add(name: string, value: number, time: number) {
    let s = this.series.find((x) => x.name === name)
    if (!s) {
      if (this.series.length >= 12) return
      this.series.push((s = { name, times: [], values: [] }))
    }
    s.times.push(time)
    s.values.push(value)
    if (s.times.length > MOST * 1.2) {
      s.times.splice(0, s.times.length - MOST)
      s.values.splice(0, s.values.length - MOST)
    }
    this.version++
  }
  /** One row for each moment, one column for each value. Spreadsheets open this. */
  csv() {
    const rows = new Map<string, Map<string, number>>()
    for (const s of this.series)
      s.times.forEach((t, i) => {
        const key = t.toFixed(3)
        if (!rows.has(key)) rows.set(key, new Map())
        rows.get(key)!.set(s.name, s.values[i])
      })
    // A name that starts like a formula would run in a spreadsheet, so it gets a mark in front.
    const cell = (x: string) =>
      /[",\n]|^[=+\-@]/.test(x) ? `"${/^[=+\-@]/.test(x) ? "'" : ''}${x.replace(/"/g, '""')}"` : x
    const head = ['time in s', ...this.series.map((s) => cell(s.name))]
    const body = [...rows]
      .sort((a, b) => Number(a[0]) - Number(b[0]))
      .map(([t, r]) => [t, ...this.series.map((s) => r.get(s.name) ?? '')])
    return [head, ...body].map((r) => r.join(',')).join('\n') + '\n'
  }
}
export function read(line: string): [string, number][] {
  const text = line.trim()
  const named = [
    ...text.matchAll(/([^\s:,;][^:,;\t]*?)\s*:\s*(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)(?=\s*(?:[,;\s]|$))/gi),
  ]
  if (named.length) return named.map((m) => [m[1].trim().slice(0, 40), Number(m[2])])
  if (/^-?\d+(\.\d+)?([,;\s]+-?\d+(\.\d+)?)*$/.test(text))
    return text.split(/[,;\s]+/).map((v, i) => [`value ${i + 1}`, Number(v)])
  return []
}
/** Round steps for an axis: 1, 2 or 5 and their tens */
export function ticks(low: number, high: number, most: number) {
  const span = high - low || 1
  const raw = span / most
  const ten = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map((x) => x * ten).find((x) => x >= raw)!
  const out: number[] = []
  for (let v = Math.ceil(low / step) * step; v <= high + step * 1e-6; v += step)
    out.push(Number(v.toPrecision(10)))
  return out
}
