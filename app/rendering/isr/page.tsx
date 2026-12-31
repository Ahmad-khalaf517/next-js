import Back from '@/components/Back'
import Stamp from '@/components/Stamp'
import Code from '@/components/Code'

export const metadata = { title: 'ISR' }
// Static, but rebuilt in the background when it is older than 10 seconds.
export const revalidate = 10

export default function ISR() {
  return (
    <>
      <Back />
      <div className="kicker">Incremental Static Regeneration</div>
      <h1>ISR: static, but never stale for long</h1>
      <Stamp label="Static page, refreshed every 10 s" />
      <p>After a production build: refresh quickly and the time stays the same. Wait over 10 seconds, refresh once (you still see the old page while it rebuilds), refresh again and the new time appears.</p>
      <Code title="app/rendering/isr/page.tsx">{`
export const revalidate = 10   // seconds

export default function ISR() {
  return <Stamp label="Static page, refreshed every 10 s" />
}`}</Code>
    </>
  )
}
