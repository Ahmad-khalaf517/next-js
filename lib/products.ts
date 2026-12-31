// The same shop idea as the projects you've built.
// In a real app this file would be a repository that queries PostgreSQL, like in your Express projects. It only ever runs on the server.
export type Product = {
  id: string
  name: string
  category: 'laptops' | 'audio' | 'accessories'
  price: number
  rating: number
  stock: number
}

const seed: Product[] = [
  { id: '1', name: 'Aero 14 Laptop', category: 'laptops', price: 1199, rating: 4.7, stock: 12 },
  { id: '2', name: 'Pixel Book Go', category: 'laptops', price: 849, rating: 4.3, stock: 5 },
  { id: '3', name: 'Studio Headphones', category: 'audio', price: 249, rating: 4.8, stock: 30 },
  { id: '4', name: 'Pocket Speaker', category: 'audio', price: 59, rating: 4.1, stock: 80 },
  { id: '5', name: 'Mechanical Keyboard', category: 'accessories', price: 129, rating: 4.6, stock: 22 },
  { id: '6', name: 'USB-C Hub', category: 'accessories', price: 39, rating: 4.0, stock: 0 },
]

// Survives hot reloads in dev. Data resets when the server restarts, which is fine for class.
const g = globalThis as unknown as { __products?: Product[] }
g.__products ??= [...seed]

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function getProducts(delay = 0): Promise<Product[]> {
  if (delay) await wait(delay) // pretend the database is slow
  return [...g.__products!]
}

export async function getProduct(id: string, delay = 0): Promise<Product | undefined> {
  if (delay) await wait(delay)
  return g.__products!.find((p) => p.id === id)
}

export async function addProduct(p: Omit<Product, 'id'>): Promise<Product> {
  const product = { ...p, id: String(g.__products!.length + 1) }
  g.__products!.push(product)
  return product
}

export async function getReviews(id: string, delay = 0) {
  await wait(delay)
  return [
    { who: 'Lina', text: 'Does exactly what it says.' },
    { who: 'Omar', text: `Product ${id}: would buy again.` },
  ]
}
