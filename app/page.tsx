import Link from 'next/link'

export default function Home() {
  return (
    <>
      <div className="kicker">Session</div>
      <h1>Next.js vs React</h1>
      <p className="lead">React is a <b>library</b> for building UIs. Next.js is a <b>framework</b> built on React that adds routing, rendering on the server, a backend and deployment.</p>

      <div className="grid two">
        <div className="card">
          <h3 className="tag-react">React (+ Vite)</h3>
          <ul>
            <li>You choose the router, data fetching, build tool</li>
            <li>Renders in the browser (CSR)</li>
            <li>Backend is a separate project</li>
            <li>Output: static files + one JS bundle</li>
          </ul>
        </div>
        <div className="card">
          <h3 className="tag-next">Next.js</h3>
          <ul>
            <li>Routing, layouts, metadata, images built in</li>
            <li>Renders on the server or at build time, then hydrates</li>
            <li>Backend lives in the same project</li>
            <li>Output: needs a Node host or a platform like Vercel</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h3>Follow the menu</h3>
        <ol>
          <li><Link href="/rendering">Rendering lab</Link>: CSR, SSR, SSG and ISR side by side, with a network simulator</li>
          <li><Link href="/routing">File-based routing</Link>: type a URL, see which file answers it</li>
          <li><Link href="/shop">Server Components + streaming</Link>: the shop from your earlier projects, read straight from the server</li>
          <li><Link href="/boundary">The &apos;use client&apos; boundary</Link>: choose what ships to the browser</li>
          <li><Link href="/actions">Server Actions + API routes</Link>: a form with no API code</li>
          <li><Link href="/compare">React vs Next.js</Link>: the same page two ways, and a chooser</li>
        </ol>
      </div>

      <div className="card">
        <h3>For the real differences, run a production build</h3>
        <p>In <code>npm run dev</code> every page is rendered on every request. To see static and ISR pages behave differently, run:</p>
        <pre>npm run build{'\n'}npm start</pre>
      </div>
      <div className="takeaway">Next.js does not replace React. Every Next.js component is a React component.</div>
    </>
  )
}
