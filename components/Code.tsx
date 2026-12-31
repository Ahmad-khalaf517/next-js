export default function Code({ title, children }: { title?: string; children: string }) {
  return (
    <div>
      {title && <div className="muted" style={{ fontSize: 12, margin: '4px 0' }}>{title}</div>}
      <pre>{children.trim()}</pre>
    </div>
  )
}
