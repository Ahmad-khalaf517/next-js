'use client'
import { useState } from 'react'

type Mode = 'CSR' | 'SSR' | 'SSG' | 'ISR'
const NETS = {
  fast: { label: 'Fast Wi-Fi', rtt: 40, kbps: 20000 },
  '4g': { label: '4G', rtt: 100, kbps: 5000 },
  slow: { label: 'Slow 3G', rtt: 400, kbps: 400 },
}
type Net = keyof typeof NETS

const INFO: Record<Mode, { html: string; where: string; use: string }> = {
  CSR: { html: 'Empty shell. Content appears after JS runs and fetches data.', where: 'Browser', use: 'Dashboards behind a login' },
  SSR: { html: 'Full HTML, generated for every request.', where: 'Server, per request', use: 'Personalised or always-fresh pages' },
  SSG: { html: 'Full HTML, generated once at build time.', where: 'Build, served from a CDN', use: 'Docs, marketing, blogs' },
  ISR: { html: 'Static HTML that is rebuilt in the background every N seconds.', where: 'Build + background refresh', use: 'Product pages, news' },
}

// Teaching model, not a measurement: it shows the ORDER of events, not exact milliseconds.
function timeline(mode: Mode, net: Net, serverMs: number) {
  const { rtt, kbps } = NETS[net]
  const dl = (kb: number) => (kb * 8 * 1000) / kbps // ms to download kb
  const jsKb = mode === 'CSR' ? 180 : 90 // Server Components ship less JS
  const js = dl(jsKb)
  const hydrate = 80
  if (mode === 'CSR') {
    const html = rtt
    const jsDone = html + rtt + js
    const data = jsDone + rtt + 300
    return { html, content: data, interactive: data + hydrate, jsKb, steps: ['HTML shell', 'Download JS', 'Fetch data', 'Render'] as string[], seg: [[0, html], [html, jsDone], [jsDone, data], [data, data + hydrate]] }
  }
  const server = mode === 'SSR' ? serverMs : 0
  const html = (mode === 'SSR' ? rtt : rtt * 0.4) + server
  const jsDone = html + js
  return { html, content: html, interactive: jsDone + hydrate, jsKb, steps: ['Full HTML (content visible)', 'Download JS', 'Hydrate'] as string[], seg: [[0, html], [html, jsDone], [jsDone, jsDone + hydrate]] }
}

export default function RenderSim() {
  const [mode, setMode] = useState<Mode>('CSR')
  const [net, setNet] = useState<Net>('4g')
  const [serverMs, setServerMs] = useState(250)
  const t = timeline(mode, net, serverMs)
  const max = Math.max(...(['CSR', 'SSR', 'SSG', 'ISR'] as Mode[]).map((m) => timeline(m, 'slow', 800).interactive))
  const pct = (ms: number) => `${(ms / max) * 100}%`
  const colors = ['acc-bg', 'warn-bg', 'good-bg', 'mut-bg']

  return (
    <div className="card">
      <h3>Network simulator</h3>
      <div className="row">
        {(Object.keys(INFO) as Mode[]).map((m) => (
          <button key={m} className={m === mode ? '' : 'alt'} onClick={() => setMode(m)}>{m}</button>
        ))}
        <span className="muted">|</span>
        {(Object.keys(NETS) as Net[]).map((n) => (
          <button key={n} className={n === net ? 'small' : 'small alt'} onClick={() => setNet(n)}>{NETS[n].label}</button>
        ))}
      </div>
      {mode === 'SSR' && (
        <label className="row">Server work (database, API): <input type="range" min={50} max={800} step={50} value={serverMs} onChange={(e) => setServerMs(+e.target.value)} /> <b>{serverMs} ms</b></label>
      )}

      <div className="grid three">
        <div><div className="muted">HTML contains</div>{INFO[mode].html}</div>
        <div><div className="muted">Rendered</div>{INFO[mode].where}</div>
        <div><div className="muted">Best for</div>{INFO[mode].use}</div>
      </div>

      <div style={{ margin: '14px 0 6px' }}>
        {t.steps.map((s, i) => (
          <div className="lane" key={s}>
            <span>{s}</span>
            <div className="track"><div className={`seg ${colors[i]}`} style={{ left: pct(t.seg[i][0]), width: pct(t.seg[i][1] - t.seg[i][0]) }} /></div>
            <span className="muted">{Math.round(t.seg[i][1] - t.seg[i][0])} ms</span>
          </div>
        ))}
      </div>

      <div className="row">
        <span className="pill good">User sees content: <b>{Math.round(t.content)} ms</b></span>
        <span className="pill warn">Page is interactive: <b>{Math.round(t.interactive)} ms</b></span>
        <span className="pill">JS shipped: <b>{t.jsKb} kB</b></span>
      </div>
      <p className="muted" style={{ marginBottom: 0 }}>Teaching model: it shows the order of events, not real measurements. Try Slow 3G with CSR, then with SSG.</p>
    </div>
  )
}
