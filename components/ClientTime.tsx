'use client'
import { useEffect, useState } from 'react'

// A CLIENT component fetching in useEffect: exactly what a plain React app does.
export default function ClientTime() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    fetch('/api/time').then((r) => r.json()).then((d) => setTime(d.time))
  }, [])
  return (
    <div className="stamp">
      {time === null ? <div className="skeleton" style={{ width: 220 }} /> : <div>Data arrived in the browser: <b>{new Date(time).toLocaleTimeString('en-GB')}</b></div>}
    </div>
  )
}
