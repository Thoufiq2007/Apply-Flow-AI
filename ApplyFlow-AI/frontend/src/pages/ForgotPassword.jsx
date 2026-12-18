import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout.jsx'
import { Alert, Button, Field } from '../components/ui.jsx'
import { authService } from '../services/authService'
import { parseError } from '../services/api'
import { validateEmail } from '../utils/validators'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    const v = validateEmail(email)
    setError(v)
    setMessage('')
    if (v) return
    setSubmitting(true)
    try {
      const res = await authService.forgotPassword(email.trim())
      setMessage(res.message)
    } catch (err) {
      setError(parseError(err).message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email and we'll send you a reset link."
      footer={<Link to="/login" className="font-semibold text-brand-700 hover:underline">Back to sign in</Link>}
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {message && <Alert type="success">{message}</Alert>}
        <Field label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} />
        <Button type="submit" loading={submitting} className="w-full">Send reset link</Button>
      </form>
    </AuthLayout>
  )
}
