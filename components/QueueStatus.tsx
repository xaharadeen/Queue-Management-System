'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { formatDistanceToNow } from 'date-fns'

export default function QueueStatus() {
  const [reports, setReports] = useState<any[]>([])
  const [userId, setUserId] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const saved = localStorage.getItem('user_details')
    if (saved) setUserId(JSON.parse(saved).id)
  }, [])

  useEffect(() => {
    if (!userId) return
    const fetch = async () => {
      const { data } = await supabase.from('queue_reports').select('*').eq('user_id', userId).order('created_at', { ascending: false })
      if (data) setReports(data)
    }
    fetch()
    const sub = supabase.channel('q').on('postgres_changes', { event: '*', schema: 'public', table: 'queue_reports', filter: `user_id=eq.${userId}` }, () => fetch()).subscribe()
    return () => { supabase.removeChannel(sub) }
  }, [userId, supabase])

  if (!userId) return null

  return (
    <div className="w-full max-w-md mt-8 space-y-4">
      {reports.map(r => (
        <div key={r.id} className="bg-white p-4 rounded-xl shadow border">
          <div className="flex justify-between">
            <span className="font-bold">{r.category}</span>
            <span className="text-xs uppercase font-black">{r.status}</span>
          </div>
          <div className="text-[10px] text-slate-400">{formatDistanceToNow(new Date(r.created_at))} ago</div>
        </div>
      ))}
    </div>
  )
}
