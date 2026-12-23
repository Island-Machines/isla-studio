import { useState, useEffect } from 'react'
import { useStream, useStudio } from './store'

export function useStatus() {
  const reading = useStream((s) => s.reading)
  const receivedAt = useStream((s) => s.receivedAt)
  const last = useStream((s) => s.last)
  const lastAt = useStream((s) => s.lastAt)
  const connected = useStudio((s) => s.connected)
  const [now, tick] = useState(() => performance.now())
  useEffect(() => {
    if (!connected && !last) return
    const t = setInterval(() => tick(performance.now()), 250)
    return () => clearInterval(t)
  }, [connected, !!last])
  const live = Boolean(
    connected && reading?.frame && reading.status === 'live' && now - receivedAt < 750 && now - lastAt < 750,
  )
  return {
    live,
    last,
    current: live ? last : null,
    status: !connected ? 'Disconnected' : live ? 'Live' : last ? 'Readings frozen' : 'Awaiting sensors',
    age: last ? Math.max(0, Math.floor((now - lastAt) / 1000)) : 0,
  }
}
