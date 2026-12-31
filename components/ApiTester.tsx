'use client'
import { useState } from 'react'

export default function ApiTester() {
  const [cat, setCat] = useState('')
  const [out, setOut] = useState('')
  const call = async () => {
    const url = '/api/products' + (cat ? `?category=${cat}` : '')
    const res = await fetch(url)
    setOut(`GET ${url}  →  ${res.status}\n` + JSON.stringify(await res.json(), null, 2))
  }
  return (
    <div className="card">
      <h3>Call the Route Handler</h3>
      <div className="row">
        <select value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">all categories</option><option>laptops</option><option>audio</option><option>accessories</option>
        </select>
        <button onClick={call}>GET /api/products</button>
      </div>
      {out && <pre style={{ maxHeight: 260 }}>{out}</pre>}
    </div>
  )
}
