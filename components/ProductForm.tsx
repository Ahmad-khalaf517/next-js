'use client'
import { useActionState } from 'react'
import { createProduct, type FormState } from '@/app/actions/actions'

export default function ProductForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createProduct, { ok: false, message: '' })
  return (
    <form action={action} className="card">
      <h3>Add a product</h3>
      <div className="row">
        <input type="text" name="name" placeholder="Name" />
        <input type="number" name="price" placeholder="Price" step="0.01" />
        <select name="category" defaultValue="accessories">
          <option>laptops</option><option>audio</option><option>accessories</option>
        </select>
        <button disabled={pending}>{pending ? 'Saving…' : 'Save'}</button>
      </div>
      {state.message && <p className={state.ok ? 'good' : 'bad'} style={{ margin: 0 }}>{state.message}</p>}
    </form>
  )
}
