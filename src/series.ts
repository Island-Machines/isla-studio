// Keep the time order and the local extrema of each bucket when a run has
// more samples than the plot has pixels. The JSONL history stays untouched.
export function envelope(samples: number[][], budget = 1200) {
  const valid = samples.filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y))
  if (valid.length <= budget) return valid
  const size = Math.max(2, Math.ceil((valid.length - 2) / Math.max(1, Math.floor((budget - 2) / 2))))
  const result = [valid[0]]
  for (let i = 1; i < valid.length - 1; i += size) {
    let low = i,
      high = i
    for (let k = i + 1; k < Math.min(valid.length - 1, i + size); k++) {
      if (valid[k][1] < valid[low][1]) low = k
      if (valid[k][1] > valid[high][1]) high = k
    }
    result.push(valid[Math.min(low, high)])
    if (low !== high) result.push(valid[Math.max(low, high)])
  }
  result.push(valid[valid.length - 1])
  return result
}
export function stepTicks(from: number, to: number) {
  const count = Math.min(4, Math.max(1, Math.floor(to - from)))
  return Array.from({ length: count + 1 }, (_, i) => Math.round(from + ((to - from) * i) / count))
}
