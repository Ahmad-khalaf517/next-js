import BoundaryLab from '@/components/BoundaryLab'
import Code from '@/components/Code'

export const metadata = { title: "The 'use client' boundary" }

export default function Boundary() {
  return (
    <>
      <div className="kicker">Server + client</div>
      <h1>The &apos;use client&apos; boundary</h1>
      <p className="lead">In Next.js every component is a <b>Server Component</b> unless you opt out. Server Components never ship their code to the browser. Toggle each one and watch the bundle.</p>
      <BoundaryLab />
      <h2>Server vs Client Component</h2>
      <div className="grid two">
        <Code title="Server Component (default)">{`
// no directive
export default async function Page() {
  const rows = await db.products.find()  // OK
  return <List rows={rows} />
}
// cannot: useState, useEffect, onClick`}</Code>
        <Code title="Client Component">{`
'use client'
export default function Counter() {
  const [n, setN] = useState(0)          // OK
  return <button onClick={() => setN(n+1)}>{n}</button>
}
// cannot: read the database or secrets`}</Code>
      </div>
      <div className="takeaway">In React every component is a client component. In Next.js you pay for JavaScript only where you ask for it.</div>
    </>
  )
}
