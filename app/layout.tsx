import './globals.css'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
const inter = Inter({ subsets: ['latin'] })
export const metadata = { title: 'MedQueue' }
export const viewport = { width: 'device-width', initialScale: 1 }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50`}>
        <Toaster />
        <main className="container mx-auto px-4">{children}</main>
      </body>
    </html>
  )
}
