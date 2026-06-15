import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'AI Mock Interview',
  description: 'AI Mock Interview Platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#0f172a] text-white min-h-screen" suppressHydrationWarning>
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  )
}