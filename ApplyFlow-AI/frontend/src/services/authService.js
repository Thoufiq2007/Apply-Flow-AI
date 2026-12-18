import api, { tokenStore } from './api'

export const authService = {
  async login(email, password) {
    const { data } = await api.post('/auth/login', { email, password })
    tokenStore.set(data)
    return data.user
  },
  async register({ fullName, email, password, role }) {
    const { data } = await api.post('/auth/register', { fullName, email, password, role })
    tokenStore.set(data)
    return data.user
  },
  async logout() {
    const refreshToken = tokenStore.refresh
    try {
      if (refreshToken) await api.post('/auth/logout', { refreshToken })
    } finally {
      tokenStore.clear()
    }
  },
  async me() {
    const { data } = await api.get('/users/me')
    return data
  },
  async forgotPassword(email) {
    const { data } = await api.post('/auth/forgot-password', { email })
    return data
  },
  async resetPassword(token, newPassword) {
    const { data } = await api.post('/auth/reset-password', { token, newPassword })
    return data
  },
}
