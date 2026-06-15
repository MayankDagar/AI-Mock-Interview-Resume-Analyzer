import Link from 'next/link'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 min-h-screen p-6 hidden md:block">
      <h2 className="text-2xl font-bold text-purple-400 mb-10">
        AI Interview
      </h2>

      <nav className="space-y-4">
        <Link
          href="/dashboard"
          className="block bg-slate-800 hover:bg-slate-700 transition px-4 py-3 rounded-xl"
        >
          Dashboard
        </Link>

        <Link
          href="/upload-resume"
          className="block bg-slate-800 hover:bg-slate-700 transition px-4 py-3 rounded-xl"
        >
          Upload Resume
        </Link>
      </nav>
    </aside>
  )
}