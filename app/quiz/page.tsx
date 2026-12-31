import QuizLab from '@/components/QuizLab'

export const metadata = { title: 'Quiz' }

export default function Quiz() {
  return (
    <>
      <div className="kicker">Wrap up</div>
      <h1>Quiz</h1>
      <p className="lead">Seven questions to check the session.</p>
      <QuizLab />
    </>
  )
}
