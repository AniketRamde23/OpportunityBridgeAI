import { useEffect, useState } from 'react'

const defaults = ['Parsing Resume...', 'Searching Globally...', 'Scoring Matches...']

export default function Loader({ label = 'Loading...', messages = defaults }) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % messages.length), 2000)
    return () => clearInterval(t)
  }, [messages])

  return (
    <div className="flex flex-col items-center gap-3 p-4 text-brand-muted">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-primary border-t-transparent" />
      <p className="text-sm font-medium">{label}</p>
      <p className="text-xs">{messages[idx]}</p>
    </div>
  )
}
