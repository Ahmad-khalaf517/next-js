import Link from 'next/link'
import { Suspense } from 'react'
import { getProducts, getReviews } from '@/lib/products'
import AddToCart from '@/components/AddToCart'
import Code from '@/components/Code'

export const metadata = { title: 'Server Components' }
// Read live data on every request so the form on the Actions page shows up here.
export const dynamic = 'force-dynamic'

// An async SERVER component: it awaits the "database" directly. No useEffect, no loading state,
// no API endpoint, and none of this code is sent to the browser.
async function ProductList() {
  const products = await getProducts(700)
  return (
    <div className="grid three">
      {products.map((p) => (
        <div className="card" key={p.id}>
          <h3><Link href={`/shop/${p.id}`}>{p.name}</Link></h3>
          <div className="muted">{p.category} · ★ {p.rating}</div>
          <p><b>${p.price}</b> · {p.stock > 0 ? `${p.stock} in stock` : <span className="bad">out of stock</span>}</p>
          <AddToCart name={p.name} disabled={p.stock === 0} />
        </div>
      ))}
    </div>
  )
}

async function Reviews() {
  const reviews = await getReviews('shop', 2200) // deliberately slower
  return (
    <div className="card">
      <h3>Latest reviews <span className="pill good">streamed in</span></h3>
      {reviews.map((r) => <p key={r.who}><b>{r.who}:</b> {r.text}</p>)}
    </div>
  )
}

const Skeleton = ({ rows = 3 }: { rows?: number }) => (
  <div className="card">{Array.from({ length: rows }, (_, i) => <div key={i} className="skeleton" />)}</div>
)

export default function Shop() {
  return (
    <>
      <div className="kicker">Server + client</div>
      <h1>Server Components + streaming</h1>
      <p className="lead">The page shell arrives immediately. Each <code>&lt;Suspense&gt;</code> section streams in when its own data is ready: products after 0.7 s, reviews after 2.2 s.</p>

      <Suspense fallback={<Skeleton />}>
        <ProductList />
      </Suspense>
      <Suspense fallback={<Skeleton rows={2} />}>
        <Reviews />
      </Suspense>

      <h2>What to notice</h2>
      <ul>
        <li>The product list reads data with <code>await</code> inside the component. In React you would need <code>useEffect</code> + an API.</li>
        <li>Only <code>Add to cart</code> is a Client Component. Everything else sends <b>zero JavaScript</b>.</li>
        <li>Open DevTools → Network → the document stays open while the sections stream in.</li>
      </ul>
      <Code title="app/shop/page.tsx (simplified)">{`
async function ProductList() {
  const products = await getProducts()     // server only: could be a DB query
  return products.map(p => (
    <Card key={p.id}>
      {p.name}
      <AddToCart name={p.name} />          // 'use client' island
    </Card>
  ))
}

export default function Shop() {
  return (
    <>
      <Suspense fallback={<Skeleton />}><ProductList /></Suspense>
      <Suspense fallback={<Skeleton />}><Reviews /></Suspense>
    </>
  )
}`}</Code>
    </>
  )
}
