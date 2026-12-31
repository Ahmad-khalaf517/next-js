import ProductForm from '@/components/ProductForm'
import ApiTester from '@/components/ApiTester'
import Code from '@/components/Code'
import Link from 'next/link'

export const metadata = { title: 'Server Actions + API routes' }

export default function Actions() {
  return (
    <>
      <div className="kicker">Server + client</div>
      <h1>Server Actions + API routes</h1>
      <p className="lead">Next.js has a backend inside the project. Two ways to use it: a <b>Route Handler</b> (a URL that returns JSON) and a <b>Server Action</b> (a function a form can call).</p>

      <h2>1. Server Action</h2>
      <ProductForm />
      <p>Try an empty name first. Then save a real product and open <Link href="/shop">the shop</Link>.</p>
      <div className="grid two">
        <Code title="app/actions/actions.ts">{`
'use server'
export async function createProduct(prev, formData) {
  const name = String(formData.get('name'))
  if (name.length < 3) return { ok: false, message: '...' }
  await addProduct({ name, ... })      // talk to the DB
  revalidatePath('/shop')              // refresh cached pages
  return { ok: true, message: 'Saved' }
}`}</Code>
        <Code title="components/ProductForm.tsx">{`
'use client'
const [state, action, pending] =
  useActionState(createProduct, initial)

<form action={action}>
  <input name="name" />
  <button disabled={pending}>Save</button>
</form>`}</Code>
      </div>

      <h2>2. Route Handler</h2>
      <ApiTester />
      <Code title="app/api/products/route.ts">{`
export async function GET(request: Request) {
  const category = new URL(request.url).searchParams.get('category')
  const all = await getProducts()
  return Response.json(category ? all.filter(p => p.category === category) : all)
}`}</Code>
      <div className="takeaway">With plain React you would build and deploy an Express API separately. In Next.js it is one project and one deploy.</div>
    </>
  )
}
