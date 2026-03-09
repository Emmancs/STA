import Aurora from './component/Aurora'
import { useState } from 'react'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Integrate with your backend API here
      // const response = await authAPI.login({ username, password })
      console.log('Login attempt:', { username, password })
    } catch (err) {
      setError(err.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans">
      {/* Full-screen Aurora Background */}
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={['#5227FF', '#00d9ff', '#7cff67']}
          amplitude={1.2}
          blend={0.5}
          speed={1.0}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-5 bg-linear-to-b from-transparent via-transparent to-slate-950/80 pointer-events-none" />

      {/* Login Card at Top */}
      <div className="absolute inset-0 z-10 flex flex-col items-center pt-12 px-4">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10 w-full max-w-md shadow-2xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(79,70,229,0.3)]">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-indigo-300 to-white tracking-tight drop-shadow-sm">
              Welcome Back
            </h2>
            <p className="text-indigo-200/70 mt-3 text-sm font-medium">Please sign in to continue</p>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            {error && (
              <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-200 text-sm">
                {error}
              </div>
            )}

            <div className="group">
              <label className="block text-sm font-semibold text-indigo-100 mb-2 ml-1 tracking-wide" htmlFor="username">Username</label>
              <div className="relative">
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-400 focus:bg-white/10 transition-all duration-300 group-hover:bg-white/10 shadow-inner focus:scale-105"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="group">
              <label className="block text-sm font-semibold text-indigo-100 mb-2 ml-1 tracking-wide" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-400 focus:bg-white/10 transition-all duration-300 group-hover:bg-white/10 shadow-inner focus:scale-105"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm mt-4">
              <label className="flex items-center cursor-pointer text-indigo-200/60 hover:text-indigo-200 transition-colors">
                <input 
                  type="checkbox" 
                  className="form-checkbox h-4 w-4 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0 mr-2"
                  disabled={loading}
                />
                Remember me
              </label>
              <a href="#" className="text-indigo-400 hover:text-indigo-300 transition-colors font-semibold">
                Forgot Password?
              </a>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-semibold 
              bg-linear-to-r from-indigo-500 to-purple-600 
              hover:from-indigo-600 hover:to-purple-700 
              hover:shadow-lg hover:shadow-indigo-500/40 
              transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-10 text-center text-sm text-indigo-200/50 font-medium">
            Don't have an account? <a href="#" className="text-indigo-400 hover:text-white transition-colors ml-1 font-semibold underline decoration-indigo-400/30 underline-offset-4">Sign up now</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login