import { Link } from 'react-router-dom'
import { Logo, Button } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const STAGES = ['Interested', 'Applied', 'Assessment', 'Interview', 'Offer']

export default function Landing() {
  const { user } = useAuth()
  return (
    <div className="min-h-screen bg-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <nav className="flex items-center gap-2" aria-label="Account">
          {user ? (
            <Link to="/dashboard"><Button>Open dashboard</Button></Link>
          ) : (
            <>
              <Link to="/login"><Button variant="ghost">Sign in</Button></Link>
              <Link to="/register"><Button>Get started</Button></Link>
            </>
          )}
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Every application, tracked from first click to offer.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-ink-700">
            ApplyFlow AI keeps your job search organised and uses AI to sharpen your resume, match you to roles, and prepare you for interviews. You decide where to apply. We never submit anything for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register"><Button className="px-6 py-3">Create a free account</Button></Link>
            <Link to="/login"><Button variant="secondary" className="px-6 py-3">Sign in</Button></Link>
          </div>
        </div>

        <div className="card p-5" aria-label="Example application pipeline">
          <p className="mb-3 text-sm font-semibold text-ink-700">Your pipeline</p>
          <ol className="grid grid-cols-5 gap-2 text-center text-xs font-medium">
            {STAGES.map((s, i) => (
              <li key={s} className="rounded-lg bg-brand-50 px-1 py-3 text-brand-800" style={{ opacity: 1 - i * 0.12 }}>{s}</li>
            ))}
          </ol>
          <div className="mt-4 space-y-2">
            {['Resume score', 'Skill gaps found', 'Interview questions ready'].map((t) => (
              <div key={t} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 text-sm">
                <span>{t}</span><span className="text-xs text-ink-500">AI-assisted</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
