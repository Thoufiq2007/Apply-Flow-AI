import { useLocation } from 'react-router-dom'

export default function NotBuilt({ title, stage }) {
  const { pathname } = useLocation()
  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-tight">{title}</h1>
      <div className="card mt-8 p-8 text-center">
        <p className="font-semibold">This module is not built yet</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-500">
          {title} is scheduled for stage {stage} of the build. The route <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">{pathname}</code> is reserved and protected.
        </p>
      </div>
    </div>
  )
}
