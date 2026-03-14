const colors = {
  Scholarship: 'bg-purple-100 text-purple-700',
  Job: 'bg-blue-100 text-blue-700',
  Internship: 'bg-green-100 text-green-700',
  Fellowship: 'bg-amber-100 text-amber-700',
  Course: 'bg-rose-100 text-rose-700',
  University: 'bg-indigo-100 text-indigo-700'
}

export default function Badge({ type, children }) {
  return <span className={`rounded-full px-2 py-1 text-xs font-semibold ${colors[type] || 'bg-slate-100 text-slate-600'}`}>{children || type}</span>
}
