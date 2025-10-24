import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../App'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(email, password, name)
      navigate('/')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8 slide-up">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">Join Marketplace</h1>
          <p className="text-base-content/70">Create your account and start selling today</p>
        </div>
        
        <div className="card bg-base-100 shadow-2xl border border-base-300 slide-up">
          <div className="card-body p-8">
            <h2 className="card-title text-2xl font-bold mb-4 hidden">Create account</h2>
          {error && (
            <div className="alert alert-error shadow-lg mb-4 fade-in">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>{error}</span>
            </div>
          )}
          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-base">Full Name</span>
              </label>
              <input 
                className="input input-bordered input-lg focus:input-primary" 
                value={name} 
                onChange={e=>setName(e.target.value)} 
                placeholder="John Doe"
                required 
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-base">Email Address</span>
              </label>
              <input 
                type="email" 
                className="input input-bordered input-lg focus:input-primary" 
                value={email} 
                onChange={e=>setEmail(e.target.value)} 
                placeholder="you@example.com"
                required 
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold text-base">Password</span>
                <span className="label-text-alt">Min. 6 characters</span>
              </label>
              <input 
                type="password" 
                className="input input-bordered input-lg focus:input-primary" 
                value={password} 
                onChange={e=>setPassword(e.target.value)}
                placeholder="Create a strong password"
                minLength={6}
                required 
              />
            </div>
            <button className="btn btn-primary btn-lg w-full gradient-primary text-white border-none shadow-lg hover:shadow-xl" disabled={loading}>
              {loading ? <span className="loading loading-spinner" /> : (
                <>
                  Create Account
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" />
                  </svg>
                </>
              )}
            </button>
          </form>
          <div className="divider">OR</div>
          <p className="text-center">
            Already have an account? <Link to="/login" className="link link-primary font-bold hover:underline">Sign in</Link>
          </p>
          </div>
        </div>
      </div>
    </div>
  )
}
