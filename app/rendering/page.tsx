import Link from 'next/link'
import RenderSim from '@/components/RenderSim'

export const metadata = { title: 'Rendering lab' }

const MODES = [
  ['csr', 'CSR', 'Client-Side Rendering', 'This is how a plain React (Vite) app works.', 'badge'],
  ['ssr', 'SSR', 'Server-Side Rendering', 'dynamic = "force-dynamic"', ''],
  ['ssg', 'SSG', 'Static Site Generation', 'dynamic = "force-static"', ''],
  ['isr', 'ISR', 'Incremental Static Regeneration', 'revalidate = 10', ''],
]

export default function Rendering() {
  return (
    <>
      <div className="kicker">How pages are built</div>
      <h1>Rendering lab</h1>
      <p className="lead">React alone gives you one option: render in the browser. Next.js lets you choose per page.</p>
      <RenderSim />
      <h2>Open each strategy</h2>
      <p className="muted">Each page prints the time its HTML was made. Refresh several times, ideally after <code>npm run build &amp;&amp; npm start</code>.</p>
      <div className="grid two">
        {MODES.map(([slug, short, long, how]) => (
          <div className="card" key={slug}>
            <h3>{short} <span className="muted" style={{ fontWeight: 400 }}>{long}</span></h3>
            <p><code>{how}</code></p>
            <Link className="btn alt" href={`/rendering/${slug}`}>Open {short} page</Link>
          </div>
        ))}
      </div>
      <div className="takeaway">Choose by how often the data changes and whether it depends on the user.</div>
    </>
  )
}
