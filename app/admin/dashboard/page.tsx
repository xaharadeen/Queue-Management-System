'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { formatDistanceToNow } from 'date-fns'
import { Users, LogOut, Settings, LayoutDashboard, History, Phone, MapPin, AlertTriangle } from 'lucide-react'

export default function AdminDashboard() {
  const [reports, setReports] = useState<any[]>([])
  const [showHistory, setShowHistory] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [newEmail, setNewEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const supabase = createClient()
  const router = useRouter()

  const fetchReports = async () => {
    const { data } = await supabase.from('queue_reports').select('*, users(*)').order('created_at', { ascending: false })
    if (data) setReports(data)
    setLoading(false)
  }

  useEffect(() => {
    const check = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) router.push('/admin/login')
      else { fetchReports(); const sub = supabase.channel('admin').on('postgres_changes', { event: '*', schema: 'public', table: 'queue_reports' }, () => fetchReports()).subscribe(); return () => { supabase.removeChannel(sub) } }
    }
    check()
  }, [])

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('queue_reports').update({ status }).eq('id', id)
    if (error) toast.error(error.message)
    else toast.success('Updated')
  }

  const activeReports = reports.filter(r => r.status === 'active')
  const cats = ['Emergency Report', 'Reporting Sick', 'Check Up']

  if (loading) return <div className="p-8 text-center">Loading...</div>

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold flex items-center gap-2"><LayoutDashboard className="text-blue-600" /> Dashboard</h2>
        <button onClick={() => supabase.auth.signOut().then(() => router.push('/admin/login'))} className="flex items-center gap-2 px-4 py-2 text-red-600 bg-red-50 rounded-lg font-medium"><LogOut size={18} /> Sign Out</button>
      </div>

      <div className="flex mb-6 p-1 bg-slate-200 rounded-xl w-fit">
        <button onClick={() => setShowHistory(false)} className={`px-6 py-2 rounded-lg font-bold ${!showHistory ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>Active</button>
        <button onClick={() => setShowHistory(true)} className={`px-6 py-2 rounded-lg font-bold ${showHistory ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>History</button>
      </div>

      {!showHistory ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cats.map(cat => (
            <div key={cat} className="space-y-4">
              <h3 className="font-bold uppercase text-xs text-slate-500">{cat} ({activeReports.filter(r => r.category === cat).length})</h3>
              {activeReports.filter(r => r.category === cat).map(r => (
                <div key={r.id} className="bg-white p-5 rounded-2xl shadow-md border border-slate-100">
                  <div className="font-bold mb-1">{r.users.full_name}</div>
                  <div className="text-xs text-slate-400 mb-4">{r.users.phone_number}</div>
                  <div className="flex gap-2">
                    <button onClick={() => updateStatus(r.id, 'processed')} className="flex-1 bg-green-600 text-white py-2 rounded-lg text-xs font-bold">Process</button>
                    <button onClick={() => updateStatus(r.id, 'cancelled')} className="flex-1 border text-red-600 py-2 rounded-lg text-xs font-bold">Cancel</button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          <table className="w-full text-left">
            <thead className="bg-slate-50"><tr><th className="p-4">Patient</th><th className="p-4">Category</th><th className="p-4">Status</th></tr></thead>
            <tbody>
              {reports.map(r => (
                <tr key={r.id} className="border-t">
                  <td className="p-4 font-medium">{r.users.full_name}</td>
                  <td className="p-4 text-sm">{r.category}</td>
                  <td className="p-4"><span className="px-2 py-1 rounded text-[10px] font-black uppercase bg-slate-100">{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
