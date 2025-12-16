import { createContext, useContext, useState, useEffect } from 'react'
import { users } from '../mock/data.js'

// Supported roles: 'admin' | 'student'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore session from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('siplab_user')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setUser(parsed)
      } catch (e) {
        localStorage.removeItem('siplab_user')
      }
    }
    setLoading(false)
  }, [])

  const login = ({ email, password }) => {
    // Find user with matching email and password
    const foundUser = users.find(
      (u) => u.email === email && u.password === password && u.status === 'Aktif'
    )

    if (!foundUser) {
      return { success: false, error: 'Email atau password salah' }
    }

    const userData = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
    }

    setUser(userData)
    localStorage.setItem('siplab_user', JSON.stringify(userData))
    return { success: true, user: userData }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('siplab_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}
