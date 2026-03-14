export default function Card({ children, accent, className = '' }) {
  return (
    <div className={`rounded-2xl bg-white shadow-md transition hover:-translate-y-1 ${className}`}>
      {accent && <div className="h-full w-1 rounded-l-2xl" style={{ backgroundColor: accent }} />}
      <div className="p-5">{children}</div>
    </div>
  )
}
