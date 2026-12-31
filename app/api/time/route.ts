export const dynamic = 'force-dynamic'

// Used by the CSR demo: data the browser fetches AFTER the page has loaded.
export async function GET() {
  await new Promise((r) => setTimeout(r, 600))
  return Response.json({ time: new Date().toISOString() })
}
