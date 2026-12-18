import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute.jsx'

let authState = { user: null, loading: false }
vi.mock('../context/AuthContext.jsx', () => ({ useAuth: () => authState }))

const renderAt = (roles) => render(
  <MemoryRouter initialEntries={['/secret']}>
    <Routes>
      <Route path="/login" element={<p>login page</p>} />
      <Route path="/dashboard" element={<p>dashboard page</p>} />
      <Route element={<ProtectedRoute roles={roles} />}>
        <Route path="/secret" element={<p>secret content</p>} />
      </Route>
    </Routes>
  </MemoryRouter>,
)

describe('ProtectedRoute', () => {
  it('redirects anonymous users to login', () => {
    authState = { user: null, loading: false }
    renderAt()
    expect(screen.getByText('login page')).toBeInTheDocument()
  })
  it('renders for signed-in users', () => {
    authState = { user: { roles: ['ROLE_STUDENT'] }, loading: false }
    renderAt()
    expect(screen.getByText('secret content')).toBeInTheDocument()
  })
  it('blocks users without the required role', () => {
    authState = { user: { roles: ['ROLE_STUDENT'] }, loading: false }
    renderAt(['ROLE_ADMIN'])
    expect(screen.getByText('dashboard page')).toBeInTheDocument()
  })
})
