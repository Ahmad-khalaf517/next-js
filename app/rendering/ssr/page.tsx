import Back from '@/components/Back'
import Stamp from '@/components/Stamp'
import Code from '@/components/Code'

export const metadata = { title: 'SSR' }
// Rendered on the server for EVERY request.
export const dynamic = 'force-dynamic'

export default function SSR() {
  return (
    <>
      <Back />
      <div className="kicker">Server-Side Rendering</div>
      <h1>SSR: fresh on every request</h1>
      <Stamp label="Server-rendered page" />
      <p>The time changes on every refresh, because the server runs this component again each time. View the page source: the content is already in the HTML.</p>
      <Code title="app/rendering/ssr/page.tsx">{`
export const dynamic = 'force-dynamic'

export default function SSR() {
  return <Stamp label="Server-rendered page" />  // runs on the server
}`}</Code>
    </>
  )
}
