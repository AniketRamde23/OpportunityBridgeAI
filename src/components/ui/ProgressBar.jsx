export default function ProgressBar({ value = 0 }) {
  const color = value >= 80 ? 'bg-green-500' : value >= 60 ? 'bg-amber-500' : value >= 40 ? 'bg-orange-500' : 'bg-rose-500'
  return (
    <div className="w-full">
      <div className="mb-1 text-xs font-semibold text-slate-600">{value}%</div>
      <div className="h-2 rounded-full bg-slate-200">
        <div className={`h-2 rounded-full ${color} transition-all duration-1000`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
