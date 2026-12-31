import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getProduct } from '@/lib/products'
import AddToCart from '@/components/AddToCart'

export const dynamic = 'force-dynamic'

// Dynamic metadata: every product gets its own <title>, generated on the server (great for SEO).
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const p = await getProduct(id)
  return { title: p ? p.name : 'Not found' }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params // in Next.js 15+, params is a Promise
  const p = await getProduct(id)
  if (!p) notFound()

  return (
    <>
      <p><Link href="/shop">← Back to the shop</Link></p>
      <div className="kicker">{p.category}</div>
      <h1>{p.name}</h1>
      <p className="lead">${p.price} · ★ {p.rating}</p>
      <p>{p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}</p>
      <AddToCart name={p.name} disabled={p.stock === 0} />
      <p className="muted">This page is the file <code>app/shop/[id]/page.tsx</code>. The tab title was set with <code>generateMetadata</code>.</p>
    </>
  )
}
