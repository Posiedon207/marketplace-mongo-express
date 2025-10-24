import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../App'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const onLogout = () => { logout(); navigate('/') }

  return (
    <header className="sticky top-0 z-50 bg-base-100/95 backdrop-blur-sm border-b border-base-300 shadow-lg">
      <div className="navbar container mx-auto px-4 lg:px-8">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost normal-case text-2xl font-extrabold hover:scale-105 transition-transform">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Market
            </span>
            <span className="text-base-content">place</span>
          </Link>
        </div>
        <div className="flex-none gap-2">
          <Link 
            to="/" 
            className={`hidden sm:flex btn btn-ghost gap-2 ${location.pathname==='/'?'bg-base-200':''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            <span className="hidden md:inline">Browse</span>
          </Link>
          {user && (
            <Link to="/new" className="btn btn-primary gap-2 shadow-lg hover:shadow-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              <span className="hidden sm:inline">Sell Item</span>
              <span className="sm:hidden">Sell</span>
            </Link>
          )}
          {user ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar hover:ring-2 hover:ring-primary hover:ring-offset-2">
                <div className="w-10 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-content grid place-items-center font-bold text-lg shadow-lg">
                  {(user.name||user.email||'?').charAt(0).toUpperCase()}
                </div>
              </div>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-2xl bg-base-100 rounded-2xl w-56 border border-base-300">
                <li className="menu-title px-3 py-2">
                  <div>
                    <div className="font-bold text-base">{user.name || 'User'}</div>
                    <div className="text-xs opacity-60">{user.email}</div>
                  </div>
                </li>
                <div className="divider my-1"></div>
                <li><button onClick={onLogout} className="text-error hover:bg-error/10">Logout</button></li>
              </ul>
            </div>
          ) : (
            <>
              <Link to="/login" className={`btn btn-ghost ${location.pathname==='/login'?'bg-base-200':''}`}>
                Login
              </Link>
              <Link to="/register" className="btn gradient-primary text-white border-none shadow-lg hover:shadow-xl">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
