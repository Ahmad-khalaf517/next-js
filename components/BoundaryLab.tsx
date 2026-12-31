'use client'
import { useState } from 'react'

type Comp = { name: string; kb: number; why: string; needsClient?: boolean; needsServer?: boolean }
const COMPS: Comp[] = [
  { name: 'Header', kb: 3, why: 'Static markup. Nothing interactive.' },
  { name: 'ProductList', kb: 38, why: 'Awaits the database and uses its driver (38 kB). Secrets must never reach the browser.', needsServer: true },
  { name: 'ReviewMarkdown', kb: 52, why: 'Renders markdown with a 52 kB library. Output is plain HTML, so the library can stay on the server.' },
  { name: 'SearchBox', kb: 4, why: 'Uses useState and onChange.', needsClient: true },
  { name: 'AddToCart', kb: 3, why: 'Uses onClick.', needsClient: true },
  { name: 'Footer', kb: 2, why: 'Static markup. Nothing interactive.' },
]

export default function BoundaryLab() {
  // true = 'use client' on top of that file
  const [client, setClient] = useState<Record<string, boolean>>(() => Object.fromEntries(COMPS.map((c) => [c.name, true])))
  const flip = (n: string) => setClient((s) => ({ ...s, [n]: !s[n] }))
  const set = (v: boolean) => setClient(Object.fromEntries(COMPS.map((c) => [c.name, v])))

  const shipped = COMPS.filter((c) => client[c.name]).reduce((a, c) => a + c.kb, 0)
  const total = COMPS.reduce((a, c) => a + c.kb, 0)
  const errors = COMPS.filter((c) => (c.needsClient && !client[c.name]) || (c.needsServer && client[c.name]))
  const best = COMPS.filter((c) => c.needsClient).reduce((a, c) => a + c.kb, 0)

  return (
    <div>
      <div className="row">
        <button className="alt small" onClick={() => set(true)}>Everything client (like React)</button>
        <button className="alt small" onClick={() => set(false)}>Everything server</button>
        <button className="alt small" onClick={() => setClient(Object.fromEntries(COMPS.map((c) => [c.name, !!c.needsClient])))}>Smart split</button>
      </div>

      <div className="grid two">
        <div>
          {COMPS.map((c) => {
            const isClient = client[c.name]
            const bad = (c.needsClient && !isClient) || (c.needsServer && isClient)
            return (
              <div key={c.name} className={`shell ${bad ? 'err' : 'ok'}`}>
                <div className="row" style={{ margin: 0, justifyContent: 'space-between' }}>
                  <b>{c.name}</b>
                  <label style={{ cursor: 'pointer' }}>
                    <input type="checkbox" checked={isClient} onChange={() => flip(c.name)} /> <code>&apos;use client&apos;</code>
                  </label>
                </div>
                <div className="muted" style={{ fontSize: 13 }}>{c.why}</div>
                {bad && c.needsClient && <div className="bad" style={{ fontSize: 13 }}>Error: this component uses hooks or events, which only work in a Client Component.</div>}
                {bad && c.needsServer && <div className="warn" style={{ fontSize: 13 }}>Problem: its code and secrets would be sent to every visitor&apos;s browser.</div>}
              </div>
            )
          })}
        </div>

        <div className="card">
          <h3>JavaScript sent to the browser</h3>
          <div className="track" style={{ height: 28 }}>
            <div className={`seg ${errors.length ? 'bad-bg' : 'good-bg'}`} style={{ left: 0, width: `${(shipped / total) * 100}%` }} />
          </div>
          <p style={{ fontSize: 28, margin: '8px 0' }}><b>{shipped} kB</b> <span className="muted" style={{ fontSize: 14 }}>of {total} kB</span></p>
          {errors.length === 0 && shipped === best && <p className="good"><b>Perfect.</b> Only the interactive parts ship ({best} kB).</p>}
          {errors.length === 0 && shipped > best && <p className="warn">Works, but {shipped - best} kB is shipped that did not need to be. Which components could move to the server?</p>}
          {errors.length > 0 && <p className="bad">{errors.length} problem{errors.length > 1 ? 's' : ''} above. Fix them.</p>}
          <p className="muted" style={{ marginBottom: 0 }}>Rule of thumb: keep components on the server by default. Add <code>&apos;use client&apos;</code> only at the smallest leaf that needs state, effects or events.</p>
        </div>
      </div>
    </div>
  )
}
