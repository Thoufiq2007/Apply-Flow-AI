import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService'
import { tokenStore } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(tokenStore.access))

  useEffect(() => {
    let active = true
    if (tokenStore.access) {
      authService.me()
        .then((u) => active && setUser(u))
        .catch(() => { tokenStore.clear() })
        .finally(() => active && setLoading(false))
    }
    const onExpired = () => setUser(null)
    window.addEventListener('af:session-expired', onExpired)
    return () => { active = false; window.removeEventListener('af:session-expired', onExpired) }
  }, [])

  const login = useCallback(async (email, password) => {
    const u = await authService.login(email, password)
    setUser(u)
    return u
  }, [])

  const register = useCallback(async (payload) => {
    const u = await authService.register(payload)
    setUser(u)
    return u
  }, [])

  const logout = useCallback(async () => {
    try { await authService.logout() } catch { /* token cleared regardless */ }
    setUser(null)
  }, [])

  const hasRole = useCallback((role) => Boolean(user?.roles?.includes(role)), [user])

  const value = useMemo(() => ({ user, loading, login, register, logout, hasRole }), [user, loading, login, register, logout, hasRole])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
