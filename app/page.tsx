import QueueForm from '@/components/QueueForm'
import QueueStatus from '@/components/QueueStatus'
export default function Home() {
  return (
    <div className="flex flex-col items-center py-10">
      <QueueForm />
      <QueueStatus />
    </div>
  )
}
