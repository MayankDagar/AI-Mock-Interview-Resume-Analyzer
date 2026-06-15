export default function Navbar() {
  return (
    <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <button className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-xl font-semibold">
        Logout
      </button>
    </div>
  )
}