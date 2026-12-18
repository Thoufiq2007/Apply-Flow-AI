import { CheckCircle2, Circle } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

const MODULES = [
  { name: 'Account, sign-in and roles', done: true },
  { name: 'Jobs, bookmarks and application tracker', done: false },
  { name: 'Resume analyzer, job matcher, cover letters', done: false },
  { name: 'Interview preparation and resume builder', done: false },
  { name: 'Reminders, notifications and admin tools', done: false },
]

export default function Dashboard() {
  const { user } = useAuth()
  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-tight">Hi {user.fullName.split(' ')[0]}</h1>
      <p className="mt-1 text-sm text-ink-500">Signed in as {user.email} ({user.roles.map((r) => r.replace('ROLE_', '').toLowerCase()).join(', ')}).</p>

      <section className="card mt-8 p-6" aria-labelledby="build-status">
        <h2 id="build-status" className="font-display text-lg font-semibold">Build status</h2>
        <p className="mt-1 text-sm text-ink-500">
          Application statistics and charts appear here once the tracker module is added in the next stage. No placeholder numbers are shown.
        </p>
        <ul className="mt-5 space-y-3">
          {MODULES.map((m) => (
            <li key={m.name} className="flex items-center gap-3 text-sm">
              {m.done ? <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-label="Done" /> : <Circle className="h-5 w-5 text-ink-300" aria-label="Not built yet" />}
              <span className={m.done ? 'font-medium' : 'text-ink-500'}>{m.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
