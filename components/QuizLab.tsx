'use client'
import { useState } from 'react'

const QUIZ = [
  { q: 'Which statement is true?', o: ['Next.js is a replacement for React', 'Next.js is a framework built on React', 'React is built on Next.js'], a: 1, why: 'Every Next.js component is a React component.' },
  { q: 'A blog needs great SEO and rarely changes. Best strategy?', o: ['CSR', 'SSR on every request', 'SSG'], a: 2, why: 'Built once, served from a CDN, content already in the HTML.' },
  { q: 'Which file creates the URL /shop/42?', o: ['app/shop/page.tsx', 'app/shop/[id]/page.tsx', 'app/shop/42.tsx'], a: 1, why: 'Square brackets make a dynamic segment.' },
  { q: 'A component calls useState. What must it have?', o: ["'use client' at the top", "'use server' at the top", 'Nothing, it works as is'], a: 0, why: 'Hooks and events only run in the browser.' },
  { q: 'Where can a Server Component safely read a database password?', o: ['Anywhere in the file', 'Only inside useEffect', 'It must never touch it'], a: 0, why: 'Server Component code is never sent to the browser.' },
  { q: 'What does revalidate = 10 do?', o: ['Rebuilds the static page in the background after 10 s', 'Makes the page load in 10 ms', 'Deletes the page after 10 s'], a: 0, why: 'That is Incremental Static Regeneration.' },
  { q: 'Which is a good reason to stay with React + Vite?', o: ['An internal dashboard behind a login, hosted as static files', 'A public shop that must rank on Google', 'A blog with thousands of pages'], a: 0, why: 'No SEO need, and static hosting is cheap and simple.' },
]

export default function QuizLab() {
  const [picked, setPicked] = useState<Record<number, number>>({})
  const score = QUIZ.filter((q, i) => picked[i] === q.a).length
  const answered = Object.keys(picked).length
  return (
    <div>
      {QUIZ.map((q, i) => (
        <div className="card" key={i}>
          <b>{i + 1}. {q.q}</b>
          <div className="row">
            {q.o.map((opt, j) => {
              const done = picked[i] !== undefined
              const cls = !done ? 'alt' : j === q.a ? '' : picked[i] === j ? 'alt bad' : 'alt'
              return <button key={j} className={cls} disabled={done} style={done && j === q.a ? { background: 'var(--good)', borderColor: 'var(--good)', opacity: 1 } : done && picked[i] === j ? { borderColor: 'var(--bad)', color: 'var(--bad)', opacity: 1 } : undefined} onClick={() => setPicked({ ...picked, [i]: j })}>{opt}</button>
            })}
          </div>
          {picked[i] !== undefined && <div className={picked[i] === q.a ? 'good' : 'bad'}>{picked[i] === q.a ? 'Correct. ' : 'Not quite. '}<span className="muted">{q.why}</span></div>}
        </div>
      ))}
      <div className="takeaway">Score: {score} / {QUIZ.length} {answered === QUIZ.length && (score === QUIZ.length ? ' · Perfect!' : ' · Review the pages you missed.')}</div>
      <button className="alt" onClick={() => setPicked({})}>Reset</button>
    </div>
  )
}
