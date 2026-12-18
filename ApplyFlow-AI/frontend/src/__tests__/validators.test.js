import { describe, it, expect } from 'vitest'
import { validateEmail, validatePassword, validateName, hasErrors } from '../utils/validators'

describe('validators', () => {
  it('validates email', () => {
    expect(validateEmail('')).toBeTruthy()
    expect(validateEmail('nope')).toBeTruthy()
    expect(validateEmail('a@b.com')).toBe('')
  })
  it('validates password strength', () => {
    expect(validatePassword('short1')).toBeTruthy()
    expect(validatePassword('onlyletters')).toBeTruthy()
    expect(validatePassword('12345678')).toBeTruthy()
    expect(validatePassword('Password1')).toBe('')
  })
  it('validates name', () => {
    expect(validateName('  ')).toBeTruthy()
    expect(validateName('Asha')).toBe('')
  })
  it('detects errors', () => {
    expect(hasErrors({ a: '', b: 'x' })).toBe(true)
    expect(hasErrors({ a: '', b: '' })).toBe(false)
  })
})
