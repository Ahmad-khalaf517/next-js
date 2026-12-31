'use client'
import { useState } from 'react'

type Route = { file: string; pattern: string; note: string; code: string }
const ROUTES: Route[] = [
  { file: 'app/layout.tsx', pattern: '(wraps every page)', note: 'Shared layout. Stays mounted while you navigate.', code: `export default function RootLayout({ children }) {\n  return <html><body><Nav />{children}</body></html>\n}` },
  { file: 'app/page.tsx', pattern: '/', note: 'The home page.', code: `export default function Home() {\n  return <h1>Home</h1>\n}` },
  { file: 'app/about/page.tsx', pattern: '/about', note: 'A folder name becomes a URL segment.', code: `export default function About() {\n  return <h1>About</h1>\n}` },
  { file: 'app/shop/page.tsx', pattern: '/shop', note: 'The product list.', code: `export default async function Shop() {\n  const products = await getProducts()\n  return <List items={products} />\n}` },
  { file: 'app/shop/[id]/page.tsx', pattern: '/shop/:id', note: 'Square brackets = dynamic segment. One file serves /shop/1, /shop/2, ...', code: `export default async function Product({ params }) {\n  const { id } = await params\n  const p = await getProduct(id)\n  return <h1>{p.name}</h1>\n}` },
  { file: 'app/blog/[...slug]/page.tsx', pattern: '/blog/*', note: 'Catch-all: matches /blog/a, /blog/a/b, /blog/a/b/c.', code: `export default async function Post({ params }) {\n  const { slug } = await params   // ['a', 'b']\n  return <h1>{slug.join(' / ')}</h1>\n}` },
  { file: 'app/(marketing)/pricing/page.tsx', pattern: '/pricing', note: 'Parentheses = route group. Organises files, not part of the URL.', code: `// URL is /pricing, not /(marketing)/pricing\nexport default function Pricing() {\n  return <h1>Pricing</h1>\n}` },
  { file: 'app/api/products/route.ts', pattern: '/api/products', note: 'route.ts is a backend endpoint, not a page.', code: `export async function GET() {\n  return Response.json(await getProducts())\n}` },
  { file: 'app/not-found.tsx', pattern: '(any unknown URL)', note: 'Shown when nothing else matches (404).', code: `export default function NotFound() {\n  return <h1>Page not found</h1>\n}` },
]

function match(url: string): Route {
  const clean = url.split('?')[0].replace(/\/+$/, '') || '/'
  const parts = clean.split('/').filter(Boolean)
  const find = (f: string) => ROUTES.find((r) => r.file === f)!
  if (clean === '/') return find('app/page.tsx')
  if (clean === '/about') return find('app/about/page.tsx')
  if (clean === '/pricing') return find('app/(marketing)/pricing/page.tsx')
  if (clean === '/shop') return find('app/shop/page.tsx')
  if (parts[0] === 'shop' && parts.length === 2) return find('app/shop/[id]/page.tsx')
  if (parts[0] === 'blog' && parts.length >= 2) return find('app/blog/[...slug]/page.tsx')
  if (clean === '/api/products') return find('app/api/products/route.ts')
  return find('app/not-found.tsx')
}

const TRY = ['/', '/shop', '/shop/42', '/blog/2025/next-intro', '/pricing', '/contact']

export default function RouteExplorer() {
  const [url, setUrl] = useState('/shop/42')
  const [picked, setPicked] = useState<string | null>(null)
  const hit = match(url)
  const shown = ROUTES.find((r) => r.file === picked) ?? hit

  return (
    <div className="grid two">
      <div className="card">
        <h3>1. Type a URL</h3>
        <div className="row">
          <input type="text" value={url} onChange={(e) => { setUrl(e.target.value); setPicked(null) }} style={{ flex: 1 }} aria-label="URL" />
        </div>
        <div className="row">
          {TRY.map((u) => <button key={u} className="small alt" onClick={() => { setUrl(u); setPicked(null) }}>{u}</button>)}
        </div>
        <h3 style={{ marginTop: 16 }}>2. Or click a file</h3>
        {ROUTES.map((r) => (
          <span key={r.file} className={`file ${r.file === shown.file ? 'on' : ''}`} onClick={() => setPicked(r.file)}>{r.file}</span>
        ))}
      </div>
      <div className="card">
        <h3>Answered by</h3>
        <p className="stamp" style={{ margin: '0 0 8px' }}>{shown.file}</p>
        <div className="row"><span className="pill good">URL pattern: {shown.pattern}</span></div>
        <p>{shown.note}</p>
        <pre>{shown.code}</pre>
        <p className="muted" style={{ marginBottom: 0 }}>In React you would write this mapping yourself with React Router: <code>{'<Route path="/shop/:id" element={<Product />} />'}</code></p>
      </div>
    </div>
  )
}
