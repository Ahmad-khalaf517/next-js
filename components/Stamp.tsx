// A SERVER component: it runs on the server, so this time is the server's time.
export default function Stamp({ label }: { label: string }) {
  const now = new Date()
  return (
    <div className="stamp">
      <div>{label}</div>
      <div>HTML generated at <b>{now.toLocaleTimeString('en-GB')}.{String(now.getMilliseconds()).padStart(3, '0')}</b></div>
      <div className="muted">Refresh the page. Does the time change?</div>
    </div>
  )
}
