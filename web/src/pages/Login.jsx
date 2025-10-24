import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../App'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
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
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">Welcome Back</h1>
          <p className="text-base-content/70">Sign in to access your account</p>
        </div>
        
        <div className="card bg-base-100 shadow-2xl border border-base-300 slide-up">
          <div className="card-body p-8">
            {error && (
              <div className="alert alert-error shadow-lg mb-4 fade-in">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span>{error}</span>
              </div>
            )}
            <form className="space-y-5" onSubmit={onSubmit}>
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
                </label>
                <input 
                  type="password" 
                  className="input input-bordered input-lg focus:input-primary" 
                  value={password} 
                  onChange={e=>setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required 
                />
              </div>
              <button className="btn btn-primary btn-lg w-full gradient-primary text-white border-none shadow-lg hover:shadow-xl" disabled={loading}>
                {loading ? <span className="loading loading-spinner" /> : (
                  <>
                    Sign In
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </>
                )}
              </button>
            </form>
            <div className="divider">OR</div>
            <p className="text-center">
              New to Marketplace? <Link to="/register" className="link link-primary font-bold hover:underline">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
