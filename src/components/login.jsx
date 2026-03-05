import { useState } from 'react'
import { supabase } from '../supabaseClient' 
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // 1. Supabase Login Request
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    })

    if (error) {
      alert(error.message)
      setLoading(false)
    } else if (data?.user) {
      // 2. Profiles table se user ka role check karna
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single()

      // ✅ 3. Login hote hi fields ko khali karna (State reset)
      setEmail('')
      setPassword('')

      // 4. Role ke mutabiq redirection
      if (profile?.role === 'admin') {
        alert('Welcome Admin!')
        navigate('/admin-panel') 
      } else {
        alert('Login Successful!')
        navigate('/dashboard') 
      }
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f4f6] p-4 font-sans">
      {/* Blue Border Card Design - Same as Signup */}
<div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border-t-8 border-[#0057a8] p-10">
        <h2 className="text-4xl font-black text-[#0057a8] text-center mb-2 tracking-tight">Welcome Back</h2>
        <p className="text-gray-400 text-center mb-10 font-medium">Login to your institute account</p>

        {/* autoComplete="off" aur name="new-email" browser autofill ko rokne ke liye */}
        <form onSubmit={handleLogin} className="space-y-6" autoComplete="off">
          <div className="space-y-1">
            <label className="text-[#0057a8] font-bold text-sm ml-1 italic">Email Address</label>
            <input
              type="email"
              name="user-email-login"
              placeholder="Enter your email"
              className="w-full px-5 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#66b032] outline-none transition-all bg-gray-50"
              value={email} // 👈 State binding for clearing field
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="off"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-[#0057a8] font-bold text-sm ml-1 italic">Password</label>
            <input
              type="password"
              name="user-password-login"
              placeholder="Enter your password"
              className="w-full px-5 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#66b032] outline-none transition-all bg-gray-50"
              value={password} // 👈 State binding for clearing field
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#66b032] text-white font-black py-4 rounded-2xl hover:bg-[#589a2b] transition-all shadow-lg active:scale-95 uppercase tracking-widest"
          >
            {loading ? 'Logging in...' : 'LOGIN'}
          </button>
        </form>

        {/* Signup Link Section */}
        <div className="mt-10 text-center pt-6 border-t border-gray-100">
          <p className="text-sm text-gray-500 font-medium">
            Don't have an account? 
            <span 
              onClick={() => navigate('/signup')} 
              className="text-[#66b032] font-black cursor-pointer hover:underline ml-1"
            >
              Create One
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login