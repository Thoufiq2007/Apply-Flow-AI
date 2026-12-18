import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AppLayout from './layouts/AppLayout.jsx'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NotBuilt from './pages/NotBuilt.jsx'
import NotFound from './pages/NotFound.jsx'
import { useAuth } from './context/AuthContext.jsx'

// Modules scheduled for later stages: [path, title, stage]
const PLANNED = [
  ['resumes', 'Resumes', 3], ['analyzer', 'Resume analyzer', 3], ['matcher', 'Job matcher', 3],
  ['cover-letters', 'Cover letters', 3], ['builder', 'Resume builder', 4], ['jobs', 'Jobs', 2],
  ['tracker', 'Application tracker', 2], ['interviews', 'Interview prep', 4], ['reports', 'Interview reports', 4],
  ['notifications', 'Notifications', 5], ['profile', 'Profile', 2], ['settings', 'Settings', 5],
]

function GuestOnly({ children }) {
  const { user, loading } = useAuth()
  if (loading) return null
  return user ? <Navigate to="/dashboard" replace /> : children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          {PLANNED.map(([path, title, stage]) => (
            <Route key={path} path={`/${path}`} element={<NotBuilt title={title} stage={stage} />} />
          ))}
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['ROLE_ADMIN']} />}>
        <Route element={<AppLayout />}>
          <Route path="/admin" element={<NotBuilt title="Admin dashboard" stage={5} />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
