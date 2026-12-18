import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout.jsx'
import { Alert, Button, Field } from '../components/ui.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { parseError } from '../services/api'
import { hasErrors, validateEmail, validateName, validatePassword } from '../utils/validators'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'STUDENT' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    const next = {
      fullName: validateName(form.fullName),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
    }
    setErrors(next)
    setApiError('')
    if (hasErrors(next)) return
    setSubmitting(true)
    try {
      await register({ ...form, fullName: form.fullName.trim(), email: form.email.trim() })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      const { message, fieldErrors } = parseError(err)
      setErrors((prev) => ({ ...prev, ...fieldErrors }))
      setApiError(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start organising your job search in a minute."
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-brand-700 hover:underline">Sign in</Link></>}
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {apiError && <Alert>{apiError}</Alert>}
        <Field label="Full name" name="fullName" autoComplete="name" value={form.fullName} onChange={onChange} error={errors.fullName} />
        <Field label="Email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} error={errors.email} />
        <Field label="Password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={onChange} error={errors.password} hint="At least 8 characters, with a letter and a number." />
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium text-ink-700">I am a</legend>
          <div className="grid grid-cols-2 gap-2">
            {[['STUDENT', 'Job seeker'], ['RECRUITER', 'Recruiter']].map(([value, label]) => (
              <label key={value} className={`cursor-pointer rounded-lg border px-3 py-2.5 text-center text-sm font-medium transition ${form.role === value ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-300 text-ink-700 hover:bg-slate-50'}`}>
                <input type="radio" name="role" value={value} checked={form.role === value} onChange={onChange} className="sr-only" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <Button type="submit" loading={submitting} className="w-full">Create account</Button>
      </form>
    </AuthLayout>
  )
}
