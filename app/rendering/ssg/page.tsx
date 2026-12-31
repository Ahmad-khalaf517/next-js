import Back from '@/components/Back'
import Stamp from '@/components/Stamp'
import Code from '@/components/Code'

export const metadata = { title: 'SSG' }
// Rendered ONCE at build time, then served as a static file.
export const dynamic = 'force-static'

export default function SSG() {
  return (
    <>
      <Back />
      <div className="kicker">Static Site Generation</div>
      <h1>SSG: built once, served everywhere</h1>
      <Stamp label="Static page" />
      <p>After <code>npm run build &amp;&amp; npm start</code> this time never changes, however many times you refresh: it is the moment of the build. In <code>npm run dev</code> it still changes, because dev renders on demand.</p>
      <Code title="app/rendering/ssg/page.tsx">{`
export const dynamic = 'force-static'

export default function SSG() {
  return <Stamp label="Static page" />   // runs at build time
}`}</Code>
    </>
  )
}
