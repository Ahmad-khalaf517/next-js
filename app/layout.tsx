import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import './globals.css'

// Metadata is part of the framework: no react-helmet needed. Good for SEO.
export const metadata: Metadata = {
  title: { default: 'Next.js vs React', template: '%s · Next.js vs React' },
  description: 'Interactive class demos comparing React and Next.js',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <Nav />
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
