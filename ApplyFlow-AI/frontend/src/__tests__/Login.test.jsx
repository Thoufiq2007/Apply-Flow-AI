import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Login from '../pages/Login.jsx'

const loginMock = vi.fn()
vi.mock('../context/AuthContext.jsx', () => ({ useAuth: () => ({ login: loginMock }) }))

const renderLogin = () => render(<MemoryRouter><Login /></MemoryRouter>)

describe('Login form', () => {
  beforeEach(() => loginMock.mockReset())

  it('shows validation errors and does not call the API when empty', async () => {
    renderLogin()
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }))
    expect(await screen.findByText(/enter your email address/i)).toBeInTheDocument()
    expect(screen.getByText(/enter your password/i)).toBeInTheDocument()
    expect(loginMock).not.toHaveBeenCalled()
  })

  it('submits valid credentials', async () => {
    loginMock.mockResolvedValue({ id: 1 })
    renderLogin()
    await userEvent.type(screen.getByLabelText(/email/i), 'student@applyflow.ai')
    await userEvent.type(screen.getByLabelText(/password/i), 'Student@1234')
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => expect(loginMock).toHaveBeenCalledWith('student@applyflow.ai', 'Student@1234'))
  })

  it('shows the server error message on failure', async () => {
    loginMock.mockRejectedValue({ response: { data: { message: 'Invalid email or password' } } })
    renderLogin()
    await userEvent.type(screen.getByLabelText(/email/i), 'a@b.com')
    await userEvent.type(screen.getByLabelText(/password/i), 'wrongpass1')
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password')
  })
})
