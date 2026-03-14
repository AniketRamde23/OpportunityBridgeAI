import { useEffect, useState } from 'react'

const getColor = (score) => (score >= 80 ? '#10B981' : score >= 60 ? '#F59E0B' : score >= 40 ? '#F97316' : '#F43F5E')

export default function MatchScoreRing({ score = 0, size = 64 }) {
  const [animated, setAnimated] = useState(0)
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimated(score))
    return () => cancelAnimationFrame(id)
  }, [score])

  const r = 24
  const c = 2 * Math.PI * r
  const progress = c - (Math.max(0, Math.min(animated, 100)) / 100) * c

  return (
    <svg width={size} height={size} viewBox="0 0 60 60" className="drop-shadow-sm">
      <circle cx="30" cy="30" r={r} stroke="#e2e8f0" strokeWidth="6" fill="none" />
      <circle cx="30" cy="30" r={r} stroke={getColor(score)} strokeWidth="6" fill="none" strokeDasharray={c} strokeDashoffset={progress} strokeLinecap="round" transform="rotate(-90 30 30)" style={{ transition: 'stroke-dashoffset 1s ease-out' }} />
      <text x="30" y="35" textAnchor="middle" className="fill-slate-700 text-xs font-bold">{score}</text>
    </svg>
  )
}
