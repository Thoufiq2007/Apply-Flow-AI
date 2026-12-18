import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout.jsx'
import { Alert, Button, Field } from '../components/ui.jsx'
import { authService } from '../services/authService'
import { parseError } from '../services/api'
import { validatePassword } from '../utils/validators'

export default function ResetPassword() {
  const [params] = useSearchParams()
  const token = params.get('token') || ''
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [apiError, setApiError] = useState('')
  const [done, setDone] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    const v = validatePassword(password)
    setError(v)
    setApiError('')
    if (v) return
    setSubmitting(true)
    try {
      await authService.resetPassword(token, password)
      setDone(true)
      setTimeout(() => navigate('/login', { replace: true }), 1800)
    } catch (err) {
      setApiError(parseError(err).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout title="Choose a new password" footer={<Link to="/login" className="font-semibold text-brand-700 hover:underline">Back to sign in</Link>}>
      {!token ? (
        <Alert>This reset link is missing its token. <Link to="/forgot-password" className="font-semibold underline">Request a new link</Link>.</Alert>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {apiError && <Alert>{apiError}</Alert>}
          {done && <Alert type="success">Password updated. Redirecting to sign in...</Alert>}
          <Field label="New password" name="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} error={error} hint="At least 8 characters, with a letter and a number." />
          <Button type="submit" loading={submitting} disabled={done} className="w-full">Update password</Button>
        </form>
      )}
    </AuthLayout>
  )
}
