'use server'
import { revalidatePath } from 'next/cache'
import { addProduct } from '@/lib/products'

export type FormState = { ok: boolean; message: string }

// A Server Action: this function runs ONLY on the server, but a form can call it directly.
// No fetch(), no API route, no JSON handling.
export async function createProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get('name') ?? '').trim()
  const price = Number(formData.get('price'))
  const category = String(formData.get('category')) as 'laptops' | 'audio' | 'accessories'

  // Always validate on the server: the browser can be bypassed.
  if (name.length < 3) return { ok: false, message: 'Name needs at least 3 characters.' }
  if (!Number.isFinite(price) || price <= 0) return { ok: false, message: 'Price must be a positive number.' }

  const p = await addProduct({ name, price, category, rating: 4, stock: 10 })
  revalidatePath('/shop') // the shop page shows the new product on the next visit
  return { ok: true, message: `Saved "${p.name}" (id ${p.id}). Open the shop to see it.` }
}
