const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(value) {
  if (!value?.trim()) return 'Enter your email address'
  if (!EMAIL_RE.test(value.trim())) return 'Enter a valid email address'
  return ''
}

export function validatePassword(value) {
  if (!value) return 'Enter a password'
  if (value.length < 8) return 'Use at least 8 characters'
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) return 'Include at least one letter and one number'
  return ''
}

export function validateName(value) {
  if (!value?.trim()) return 'Enter your full name'
  if (value.trim().length > 120) return 'Name is too long'
  return ''
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}
