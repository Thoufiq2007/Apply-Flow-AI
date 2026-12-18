import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Bell, Bookmark, BriefcaseBusiness, FileText, FileSearch, GitCompare, KanbanSquare, LayoutDashboard,
  LogOut, MessagesSquare, PenLine, Settings, ShieldCheck, UserRound, Menu, X, Wand2, BarChart3,
} from 'lucide-react'
import { Logo } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/resumes', label: 'Resumes', icon: FileText },
  { to: '/analyzer', label: 'Resume analyzer', icon: FileSearch },
  { to: '/matcher', label: 'Job matcher', icon: GitCompare },
  { to: '/cover-letters', label: 'Cover letters', icon: PenLine },
  { to: '/builder', label: 'Resume builder', icon: Wand2 },
  { to: '/jobs', label: 'Jobs', icon: BriefcaseBusiness },
  { to: '/tracker', label: 'Application tracker', icon: KanbanSquare },
  { to: '/interviews', label: 'Interview prep', icon: MessagesSquare },
  { to: '/reports', label: 'Interview reports', icon: BarChart3 },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function AppLayout() {
  const { user, logout, hasRole } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const items = hasRole('ROLE_ADMIN') ? [...NAV, { to: '/admin', label: 'Admin', icon: ShieldCheck }] : NAV

  const signOut = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  const sidebar = (
    <nav aria-label="Main" className="flex h-full flex-col">
      <div className="px-5 py-5"><Logo /></div>
      <ul className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-700 hover:bg-slate-100'
                }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="border-t border-slate-200 p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700" aria-hidden="true">
            {user?.fullName?.[0]?.toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{user?.fullName}</p>
            <p className="truncate text-xs text-ink-500">{user?.email}</p>
          </div>
          <button onClick={signOut} aria-label="Sign out" className="rounded-md p-1.5 text-ink-500 hover:bg-slate-100 hover:text-ink-900">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </nav>
  )

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[256px_1fr]">
      <aside className="sticky top-0 hidden h-screen border-r border-slate-200 bg-white lg:block">{sidebar}</aside>

      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <Logo />
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-md p-2 hover:bg-slate-100"><Menu className="h-5 w-5" /></button>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-white shadow-xl">
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-3 top-4 rounded-md p-1.5 hover:bg-slate-100"><X className="h-4 w-4" /></button>
            {sidebar}
          </div>
        </div>
      )}

      <main className="min-w-0 px-4 py-6 sm:px-8 lg:py-10">
        <div className="mx-auto max-w-6xl"><Outlet /></div>
      </main>
    </div>
  )
}
