import RouteExplorer from '@/components/RouteExplorer'

export const metadata = { title: 'File-based routing' }

export default function Routing() {
  return (
    <>
      <div className="kicker">How pages are built</div>
      <h1>File-based routing</h1>
      <p className="lead">The folder structure <b>is</b> the route table. No router setup, no route list to keep in sync.</p>
      <RouteExplorer />
      <div className="takeaway">Add a folder with a page.tsx and you have a new URL. Add a layout.tsx and every page below it shares it.</div>
    </>
  )
}
