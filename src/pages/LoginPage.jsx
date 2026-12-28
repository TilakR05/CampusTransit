import { useState } from 'react'
import campusBusPlaceholder from '../assets/campus-bus-placeholder.svg'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setStatusMessage('')

    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      setError('Please enter your email address.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    if (!password) {
      setError('Please enter your password.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    // Frontend prototype only: authentication will be connected to Supabase later.
    setStatusMessage(
      `Prototype validation passed for ${trimmedEmail}. Authentication is not connected yet.`
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-3 md:p-6">
      <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left: College / Bus Photograph */}
        <div className="bg-blue-950 text-white flex flex-col justify-between p-4 md:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
              P P Savani University
            </p>
            <h1 className="text-2xl font-bold mt-1">CampusTransit</h1>
            <p className="text-sm text-blue-100 mt-1">
              College Transportation Management System
            </p>
          </div>

          <div className="hidden md:block my-6">
            <img
              src={campusBusPlaceholder}
              alt="P P Savani University Campus Bus Placeholder"
              className="w-full h-48 md:h-60 object-cover rounded border border-blue-800"
            />
          </div>

          <p className="hidden md:block text-xs text-blue-200">
            Academic Working Prototype &middot; Student, Driver &amp; Admin Portal
          </p>
        </div>

        {/* Right: Login Form */}
        <div className="p-5 md:p-8 flex flex-col justify-center">
          <div className="mb-4 md:mb-6">
            <span className="inline-block text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200 rounded px-2 py-0.5 mb-2">
              Frontend Prototype
            </span>
            <h2 className="text-xl font-bold text-slate-900">Sign In</h2>
            <p className="text-sm text-slate-600 mt-1">
              Enter your university email and password to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-3 md:space-y-4">
            {error && (
              <div
                role="alert"
                className="text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2"
              >
                {error}
              </div>
            )}

            {statusMessage && (
              <div
                role="status"
                className="text-sm text-blue-900 bg-blue-50 border border-blue-200 rounded px-3 py-2"
              >
                {statusMessage}
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@ppsu.ac.in"
                autoComplete="email"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded bg-white text-slate-900 focus:outline-none focus:border-blue-900"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full px-3 py-2 pr-16 text-sm border border-slate-300 rounded bg-white text-slate-900 focus:outline-none focus:border-blue-900"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 px-3 text-xs font-medium text-blue-900 hover:text-blue-700"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-blue-900 hover:bg-blue-950 text-white text-sm font-medium rounded transition-colors cursor-pointer"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

