import { useState } from 'react'
import { supabase } from "../supabaseClient";
import { useNavigate } from 'react-router-dom'

const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: { data: { full_name: name } },
    })

    if (error) {
      alert(error.message)
      setLoading(false)
    } else {
      if (data.user) {
        await supabase.from('profiles').insert([{ id: data.user.id, email: email, role: 'user' }])
      }
      alert('Signup Successful!')
      
      // ✅ Sab khali karne ka logic
      setName('')
      setEmail('')
      setPassword('')
      navigate('/login')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f4f6] p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border-t-8 border-[#0057a8] p-10">
        <h2 className="text-4xl font-black text-[#0057a8] text-center mb-2">Create Account</h2>
        <p className="text-gray-400 text-center mb-10">Join our community portal today</p>

        {/* 1. autoComplete="off" poore form par */}
        <form onSubmit={handleSignup} className="space-y-6" autoComplete="off">
          
          <div>
            <label className="text-[#0057a8] font-bold text-sm ml-1 italic">Full Name</label>
            <input 
              type="text" 
              name="random_name_field" // Unique name taake autofill na ho
              placeholder="Your full name" 
              className="w-full px-5 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#66b032] outline-none bg-gray-50" 
              value={name}
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>

          <div>
            <label className="text-[#0057a8] font-bold text-sm ml-1 italic">Email Address</label>
            <input 
              type="email" 
              name="new_user_email_unique" // 👈 Unique name browser ko purana data dikhane se rokega
              autoComplete="off" 
              placeholder="Your email address" 
              className="w-full px-5 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#66b032] outline-none bg-gray-50" 
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div>
            <label className="text-[#0057a8] font-bold text-sm ml-1 italic">Password</label>
            <input 
              type="password" 
              name="new_user_password_unique" // 👈 Unique name
              autoComplete="new-password" 
              placeholder="Create a password" 
              className="w-full px-5 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#66b032] outline-none bg-gray-50" 
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button className="w-full bg-[#66b032] text-white font-black py-4 rounded-2xl hover:bg-[#589a2b] shadow-lg active:scale-95 uppercase">
            {loading ? 'Creating...' : 'SIGN UP'}
          </button>
        </form>

        <div className="mt-10 text-center pt-6 border-t border-gray-100">
          <p className="text-sm text-gray-500 font-medium">
            Already have an account? 
            <span onClick={() => navigate('/login')} className="text-[#0057a8] font-black cursor-pointer hover:underline ml-1">
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
export default Signup