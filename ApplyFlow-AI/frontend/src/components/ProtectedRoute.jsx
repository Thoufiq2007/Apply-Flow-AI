import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ roles }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <div role="status" className="grid min-h-screen place-items-center text-sm text-ink-500">Loading your workspace...</div>
  }
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (roles && !roles.some((r) => user.roles.includes(r))) return <Navigate to="/dashboard" replace />
  return <Outlet />
}
