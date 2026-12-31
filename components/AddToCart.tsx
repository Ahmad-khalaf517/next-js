'use client'
import { useState } from 'react'

// A small CLIENT "island": it needs useState and onClick, so it must run in the browser.
// The rest of the page stays on the server and ships no JavaScript.
export default function AddToCart({ name, disabled }: { name: string; disabled?: boolean }) {
  const [n, setN] = useState(0)
  return (
    <button className="small" disabled={disabled} onClick={() => setN(n + 1)} aria-label={`Add ${name}`}>
      {disabled ? 'Sold out' : n === 0 ? 'Add to cart' : `In cart × ${n}`}
    </button>
  )
}
