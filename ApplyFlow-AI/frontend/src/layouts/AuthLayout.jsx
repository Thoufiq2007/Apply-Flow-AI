import { Link } from 'react-router-dom'
import { Logo } from '../components/ui.jsx'

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link to="/" aria-label="ApplyFlow AI home"><Logo /></Link>
        <div className="mx-auto my-auto w-full max-w-sm py-10">
          <h1 className="font-display text-3xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-ink-500">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-sm text-ink-500">{footer}</div>}
        </div>
      </div>
      <aside className="relative hidden overflow-hidden bg-brand-900 lg:block" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#6d54f5_0,transparent_55%),radial-gradient(circle_at_80%_80%,#7c3aed_0,transparent_50%)] opacity-70" />
        <div className="relative flex h-full flex-col justify-end p-14 text-white">
          <p className="max-w-md font-display text-3xl font-semibold leading-snug">
            One place for every application, every interview, and every follow-up.
          </p>
          <p className="mt-4 max-w-md text-sm text-brand-100">
            You stay in control. ApplyFlow organises your search and never submits an application for you.
          </p>
        </div>
      </aside>
    </div>
  )
}
