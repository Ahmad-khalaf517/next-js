'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// [group, [href, label, slides]]
const NAV: [string, [string, string][]][] = [
  ['Start', [['/', 'Overview']]],
  ['How pages are built', [
    ['/rendering', 'Rendering lab'],
    ['/routing', 'File-based routing'],
  ]],
  ['Server + client', [
    ['/shop', 'Server Components + streaming'],
    ['/boundary', "The 'use client' boundary"],
    ['/actions', 'Server Actions + API routes'],
  ]],
  ['Wrap up', [
    ['/compare', 'React vs Next.js'],
    ['/quiz', 'Quiz'],
  ]],
]

export default function Nav() {
  const path = usePathname()
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href))
  return (
    <nav className="side">
      <div className="brand">Next.js vs React<br /><span className="muted" style={{ fontWeight: 400 }}>interactive session</span></div>
      {NAV.map(([group, pages]) => (
        <div key={group}>
          <h4>{group}</h4>
          {pages.map(([href, label]) => (
            <Link key={href} href={href} className={active(href) ? 'on' : ''}>{label}</Link>
          ))}
        </div>
      ))}
    </nav>
  )
}
