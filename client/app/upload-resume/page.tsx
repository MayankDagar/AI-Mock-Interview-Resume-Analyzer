import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import ResumeUpload from '@/components/ResumeUpload'

export default function UploadResumePage() {
  return (
    <main className="flex bg-[#020617] text-white min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6 max-w-4xl">
          <ResumeUpload />
        </div>
      </div>
    </main>
  )
}