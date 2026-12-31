import CompareLab from '@/components/CompareLab'

export const metadata = { title: 'React vs Next.js' }

export default function Compare() {
  return (
    <>
      <div className="kicker">Wrap up</div>
      <h1>React vs Next.js</h1>
      <p className="lead">The same product list written both ways, a side-by-side table, and a short chooser.</p>
      <CompareLab />
      <div className="takeaway">Neither is better. React is the engine, Next.js is the car built around it. Pick for the project in front of you.</div>
    </>
  )
}
