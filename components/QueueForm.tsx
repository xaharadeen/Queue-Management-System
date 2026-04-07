'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { toast } from 'react-hot-toast'
import { ClipboardList, AlertCircle, Stethoscope, User, Phone, MapPin, CheckCircle2 } from 'lucide-react'

type UserData = {
  id: string
  full_name: string
  phone_number: string
  contact_address: string
}

export default function QueueForm() {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [isChildSick, setIsChildSick] = useState(false)

  const [fullName, setFullName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [address, setAddress] = useState('')

  const supabase = createClient()

  useEffect(() => {
    const savedUser = localStorage.getItem('user_details')
    if (savedUser) {
      setUserData(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const { data, error } = await supabase.from('users').insert({
        full_name: fullName,
        phone_number: phoneNumber,
        contact_address: address
      }).select().single()

      if (error) throw error
      localStorage.setItem('user_details', JSON.stringify(data))
      setUserData(data)
      toast.success('Registration successful!')
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  const submitReport = async (category: any) => {
    if (!userData) return
    setSubmitting(true)
    try {
      const { error } = await supabase.from('queue_reports').insert({
        user_id: userData.id,
        category,
        is_child_sick: isChildSick,
        status: 'active'
      })
      if (error) throw error
      toast.success('Added to queue!')
      setIsChildSick(false)
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return null

  if (!userData) {
    return (
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <ClipboardList className="text-blue-600" /> Patient Info
        </h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <input required className="w-full p-3 border rounded-xl" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Full Name" />
          <input required className="w-full p-3 border rounded-xl" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} placeholder="Phone" />
          <textarea required className="w-full p-3 border rounded-xl" value={address} onChange={e => setAddress(e.target.value)} placeholder="Address" />
          <button disabled={submitting} className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold">Register</button>
        </form>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-bold">Hi, {userData.full_name}</h2>
          <button onClick={() => { localStorage.clear(); setUserData(null); }} className="text-xs underline text-slate-400">Reset</button>
        </div>
        <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl mb-6">
          <input type="checkbox" checked={isChildSick} onChange={e => setIsChildSick(e.target.checked)} id="child" />
          <label htmlFor="child" className="font-bold text-blue-900">Child is sick</label>
        </div>
        <div className="grid gap-4">
          <button onClick={() => submitReport('Emergency Report')} className="p-4 bg-red-600 text-white rounded-xl font-bold flex items-center justify-center gap-2"><AlertCircle /> Emergency</button>
          <button onClick={() => submitReport('Reporting Sick')} className="p-4 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2"><Stethoscope /> Reporting Sick</button>
          <button onClick={() => submitReport('Check Up')} className="p-4 bg-green-600 text-white rounded-xl font-bold flex items-center justify-center gap-2"><CheckCircle2 /> Check Up</button>
        </div>
      </div>
    </div>
  )
}
