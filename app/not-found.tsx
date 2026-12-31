import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>This is <code>app/not-found.tsx</code>, shown for any URL no file answers.</p>
      <Link href="/">Go home</Link>
    </>
  )
}
