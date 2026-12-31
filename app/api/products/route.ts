import { getProducts } from '@/lib/products'

// Route Handler: this file IS the backend endpoint  ->  GET /api/products
// With plain React you would need a separate Express server for this.
export async function GET(request: Request) {
  const category = new URL(request.url).searchParams.get('category')
  const all = await getProducts()
  const products = category ? all.filter((p) => p.category === category) : all
  return Response.json({ count: products.length, products })
}
