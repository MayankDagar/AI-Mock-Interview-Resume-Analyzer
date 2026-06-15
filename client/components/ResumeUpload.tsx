'use client'

export default function ResumeUpload() {
  return (
    <div className="border-2 border-dashed border-slate-700 rounded-3xl p-10 text-center bg-slate-900">
      <h2 className="text-2xl font-bold mb-3">
        Upload Resume
      </h2>

      <p className="text-slate-400 mb-6">
        Upload PDF or DOCX files
      </p>

      <input
        type="file"
        className="text-sm text-slate-300"
      />
    </div>
  )
}