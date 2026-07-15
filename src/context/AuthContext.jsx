import { createContext, useContext, useState } from 'react'
import client from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('wh_user')
    return stored ? JSON.parse(stored) : null
  })

  function persist(authResponse) {
    localStorage.setItem('wh_token', authResponse.token)
    localStorage.setItem(
      'wh_user',
      JSON.stringify({
        name: authResponse.name,
        email: authResponse.email,
        role: authResponse.role,
      })
    )
    setUser({ name: authResponse.name, email: authResponse.email, role: authResponse.role })
  }

  async function login(email, password) {
    const { data } = await client.post('/auth/login', { email, password })
    persist(data)
    return data
  }

  async function signup(payload) {
    const { data } = await client.post('/auth/signup', payload)
    persist(data)
    return data
  }

  function logout() {
    localStorage.removeItem('wh_token')
    localStorage.removeItem('wh_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
