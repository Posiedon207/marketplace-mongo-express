import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { api } from './api'
import Header from './components/Header'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ProductDetail from './pages/ProductDetail'
import NewProduct from './pages/NewProduct'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export default function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) { setLoading(false); return }
    api.me()
      .then(({ user }) => setUser(user))
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setLoading(false))
  }, [])

  const auth = useMemo(() => ({
    user,
    setUser,
    login: async (email, password) => {
      const { token, user } = await api.login({ email, password })
      localStorage.setItem('token', token)
      setUser(user)
    },
    register: async (email, password, name) => {
      const { token, user } = await api.register({ email, password, name })
      localStorage.setItem('token', token)
      setUser(user)
    },
    logout: () => {
      localStorage.removeItem('token')
      setUser(null)
    }
  }), [user])

  if (loading) return <div className="min-h-screen grid place-items-center"><span className="loading loading-ring loading-lg" /></div>

  return (
    <AuthContext.Provider value={auth}>
      <div className="min-h-screen bg-base-100">
        <Header />
        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/new" element={<NewProduct />} />
          </Routes>
        </main>
      </div>
    </AuthContext.Provider>
  )
}
