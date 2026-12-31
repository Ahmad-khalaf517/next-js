'use client'
import { useState } from 'react'

const REACT_CODE = `// React + Vite + React Router  (src/pages/ProductList.tsx)
import { useEffect, useState } from 'react'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:4000/api/products')   // separate Express server
      .then(r => r.json())
      .then(setProducts)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner />
  if (error) return <p>Failed</p>
  return products.map(p => <Card key={p.id} {...p} />)
}

// + install react-router, write <Routes>, set <title> by hand,
// + run and deploy a second project for the API`

const NEXT_CODE = `// Next.js  (app/shop/page.tsx)
import { getProducts } from '@/lib/products'

export const metadata = { title: 'Shop' }

export default async function ProductList() {
  const products = await getProducts()        // straight from the DB
  return products.map(p => <Card key={p.id} {...p} />)
}

// loading.tsx  -> the loading UI
// error.tsx    -> the error UI
// The folder name is the route. Metadata is built in.
// The API (if needed) lives in app/api/ in the same project.`

const ROWS: [string, string, string, 'react' | 'next' | 'both'][] = [
  ['Type', 'UI library', 'Full-stack framework (uses React)', 'both'],
  ['Routing', 'Add React Router, define routes in code', 'Built in: folders and files', 'next'],
  ['Rendering', 'Client only (CSR)', 'CSR, SSR, SSG, ISR, streaming, per page', 'next'],
  ['SEO', 'Weak by default: empty HTML', 'Strong: content is in the HTML', 'next'],
  ['Data fetching', 'useEffect, or TanStack Query', 'await in Server Components, plus the same client tools', 'next'],
  ['Backend', 'Separate Express project', 'Route Handlers and Server Actions in the same project', 'next'],
  ['Setup', 'Choose and wire every tool yourself', 'Opinionated defaults: images, fonts, metadata, TypeScript', 'next'],
  ['Hosting', 'Any static host (Netlify, S3, GitHub Pages)', 'Node server or platform (Vercel, Docker); static export possible', 'react'],
  ['Learning curve', 'Smaller: components, state, hooks', 'Larger: also rendering modes, caching, server/client split', 'react'],
  ['Flexibility', 'Total: you decide everything', 'Conventions to follow, upgrade changes to track', 'react'],
]

type Q = { q: string; yes: 'next' | 'react' }
const QS: Q[] = [
  { q: 'Do search engines or link previews need to see your content (blog, shop, marketing)?', yes: 'next' },
  { q: 'Is it mainly a dashboard behind a login, where SEO does not matter?', yes: 'react' },
  { q: 'Do you want the API and the UI in one project and one deployment?', yes: 'next' },
  { q: 'Must it be hosted as plain static files on a cheap host?', yes: 'react' },
  { q: 'Do first-load speed on slow phones and small bundles matter a lot?', yes: 'next' },
  { q: 'Do you need a tiny embeddable widget or a mobile app (React Native)?', yes: 'react' },
]

export default function CompareLab() {
  const [tab, setTab] = useState<'code' | 'table' | 'choose'>('code')
  const [filter, setFilter] = useState<'all' | 'react' | 'next'>('all')
  const [answers, setAnswers] = useState<Record<number, boolean>>({})

  const done = Object.keys(answers).length === QS.length
  const nextScore = QS.reduce((a, q, i) => a + (answers[i] === undefined ? 0 : answers[i] === (q.yes === 'next') ? 1 : 0), 0)
  const reactScore = QS.length - nextScore
  const rows = ROWS.filter((r) => filter === 'all' || r[3] === filter || r[3] === 'both')

  return (
    <div>
      <div className="row">
        {([['code', 'Same page, two ways'], ['table', 'Comparison table'], ['choose', 'Which should I use?']] as const).map(([k, l]) => (
          <button key={k} className={tab === k ? '' : 'alt'} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === 'code' && (
        <div className="grid two">
          <div><div className="tag-react">React (Vite)</div><pre>{REACT_CODE}</pre></div>
          <div><div className="tag-next">Next.js</div><pre>{NEXT_CODE}</pre></div>
        </div>
      )}

      {tab === 'table' && (
        <div className="card">
          <div className="row">
            <span className="muted">Where is it stronger?</span>
            {(['all', 'react', 'next'] as const).map((f) => (
              <button key={f} className={filter === f ? 'small' : 'small alt'} onClick={() => setFilter(f)}>{f === 'all' ? 'Show all' : f === 'react' ? 'React wins' : 'Next.js wins'}</button>
            ))}
          </div>
          <table>
            <thead><tr><th></th><th className="tag-react">React (Vite)</th><th>Next.js</th></tr></thead>
            <tbody>
              {rows.map(([k, r, n, w]) => (
                <tr key={k}>
                  <td><b>{k}</b></td>
                  <td className={w === 'react' ? 'good' : ''}>{r}</td>
                  <td className={w === 'next' ? 'good' : ''}>{n}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'choose' && (
        <div className="card">
          {QS.map((q, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div>{i + 1}. {q.q}</div>
              <div className="row" style={{ margin: '4px 0' }}>
                <button className={answers[i] === true ? 'small' : 'small alt'} onClick={() => setAnswers({ ...answers, [i]: true })}>Yes</button>
                <button className={answers[i] === false ? 'small' : 'small alt'} onClick={() => setAnswers({ ...answers, [i]: false })}>No</button>
              </div>
            </div>
          ))}
          {done ? (
            <div className="takeaway">
              {nextScore > reactScore && <>Choose <b>Next.js</b> ({nextScore} of {QS.length} answers point to it).</>}
              {nextScore < reactScore && <>Choose <b>React with Vite</b> ({reactScore} of {QS.length} answers point to it).</>}
              {nextScore === reactScore && <>It is a tie. Either works: start with the simpler one, <b>React + Vite</b>, and move to Next.js when SEO or the backend becomes painful.</>}
              <div className="row"><button className="small alt" onClick={() => setAnswers({})}>Start over</button></div>
            </div>
          ) : <p className="muted">Answer all {QS.length} questions ({Object.keys(answers).length} done).</p>}
        </div>
      )}
    </div>
  )
}
