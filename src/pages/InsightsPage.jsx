import { useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import useInsights from '../hooks/useInsights'
import { mockInsights, mockProfile } from '../utils/mockData'

export default function InsightsPage() {
  const { insights, fetchInsights } = useInsights()
  useEffect(() => { fetchInsights(JSON.parse(localStorage.getItem('ob_current_profile') || 'null') || mockProfile) }, [])
  const data = insights || mockInsights

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-6">
      <header><h1 className="text-2xl font-bold">AI Career Insights & Market Intelligence</h1><p className="text-sm text-slate-600">Based on your resume and latest global trends</p></header>
      <section className="rounded-xl bg-white p-4 shadow"><h2 className="mb-2 font-semibold">Skills Demand Radar</h2><div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.skillsAnalysis}><XAxis dataKey="skill" /><YAxis /><Tooltip /><Bar dataKey="marketDemand" fill="#10B981" /></BarChart></ResponsiveContainer></div></section>
      <section className="grid gap-4 md:grid-cols-2"><div className="rounded-xl bg-white p-4 shadow"><h3 className="font-semibold">Your Current Skills</h3><div className="mt-2 flex flex-wrap gap-2">{data.skillsAnalysis.filter((s) => s.userHas).map((s) => <span key={s.skill} className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">{s.skill}</span>)}</div></div><div className="rounded-xl bg-white p-4 shadow"><h3 className="font-semibold">Skills to Learn</h3><div className="mt-2 space-y-2">{data.skillGaps.map((g) => <div key={g.skill}><p className="text-sm">+ {g.skill} · <a href={g.freeResource.url} target="_blank" rel="noreferrer" className="text-indigo-600">{g.freeResource.name}</a></p></div>)}</div></div></section>
      <section className="rounded-xl bg-white p-4 shadow"><h2 className="mb-2 font-semibold">SDG Impact Panel</h2><div className="h-64"><ResponsiveContainer width="100%" height="100%"><RadarChart data={[{ sdg: 'SDG4', value: 80 }, { sdg: 'SDG8', value: 76 }, { sdg: 'SDG10', value: 72 }]}><PolarGrid /><PolarAngleAxis dataKey="sdg" /><PolarRadiusAxis /><Radar dataKey="value" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.4} /></RadarChart></ResponsiveContainer></div></section>
    </div>
  )
}
