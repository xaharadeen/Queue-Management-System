'use client'
import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { Lock, Mail, ShieldAlert } from 'lucide-react'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { toast.error(error.message); setLoading(false); }
    else { toast.success('Logged in'); router.push('/admin/dashboard'); }
  }

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-blue-100 rounded-full mb-4"><ShieldAlert className="text-blue-600" size={32} /></div>
          <h2 className="text-2xl font-bold">Admin Portal</h2>
        </div>
        <form onSubmit={handleLogin} className="space-y-5">
          <input type="email" required className="w-full p-3 border rounded-xl" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
          <input type="password" required className="w-full p-3 border rounded-xl" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold">Sign In</button>
        </form>
      </div>
    </div>
  )
}
