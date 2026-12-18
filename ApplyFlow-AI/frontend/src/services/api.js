import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || '/api'

export const tokenStore = {
  get access() { return localStorage.getItem('af_access') },
  get refresh() { return localStorage.getItem('af_refresh') },
  set({ accessToken, refreshToken }) {
    localStorage.setItem('af_access', accessToken)
    localStorage.setItem('af_refresh', refreshToken)
  },
  clear() {
    localStorage.removeItem('af_access')
    localStorage.removeItem('af_refresh')
  },
}

const api = axios.create({ baseURL, timeout: 30000 })

api.interceptors.request.use((config) => {
  const token = tokenStore.access
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let refreshing = null

async function refreshTokens() {
  const refreshToken = tokenStore.refresh
  if (!refreshToken) throw new Error('No refresh token')
  const { data } = await axios.post(`${baseURL}/auth/refresh`, { refreshToken })
  tokenStore.set(data)
  return data
}

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config
    const isAuthCall = original?.url?.startsWith('/auth/')
    if (error.response?.status === 401 && !original._retry && !isAuthCall && tokenStore.refresh) {
      original._retry = true
      try {
        refreshing = refreshing || refreshTokens().finally(() => { refreshing = null })
        await refreshing
        return api(original)
      } catch {
        tokenStore.clear()
        window.dispatchEvent(new Event('af:session-expired'))
      }
    }
    return Promise.reject(error)
  },
)

/** Extracts a readable message (and per-field errors) from an API error. */
export function parseError(error) {
  const data = error?.response?.data
  if (data?.message) return { message: data.message, fieldErrors: data.fieldErrors || {} }
  if (error?.code === 'ECONNABORTED') return { message: 'The request timed out. Please try again.', fieldErrors: {} }
  if (!error?.response) return { message: 'Cannot reach the server. Check that the backend is running.', fieldErrors: {} }
  return { message: 'Something went wrong. Please try again.', fieldErrors: {} }
}

export default api
