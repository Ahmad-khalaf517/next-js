import Back from '@/components/Back'
import ClientTime from '@/components/ClientTime'
import Code from '@/components/Code'

export const metadata = { title: 'CSR' }

export default function CSR() {
  return (
    <>
      <Back />
      <div className="kicker">Client-Side Rendering</div>
      <h1>CSR: the browser does the work</h1>
      <ClientTime />
      <p>You see a skeleton first, then the data. Open <b>View source</b>: the time is <b>not</b> in the HTML, so a search engine reading the raw HTML would not see it. This is the default in a plain React app.</p>
      <Code title="components/ClientTime.tsx">{`
'use client'
export default function ClientTime() {
  const [time, setTime] = useState(null)
  useEffect(() => {
    fetch('/api/time').then(r => r.json()).then(d => setTime(d.time))
  }, [])
  return time ? <b>{time}</b> : <Skeleton />
}`}</Code>
    </>
  )
}
