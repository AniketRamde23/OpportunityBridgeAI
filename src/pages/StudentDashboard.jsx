import { useEffect, useMemo, useState } from 'react'
import Loader from '../components/ui/Loader'
import OpportunityCard from '../components/cards/OpportunityCard'
import ResumeUploadPanel from '../components/ResumeUploadPanel'
import useResumeParser from '../hooks/useResumeParser'
import useOpportunitySearch from '../hooks/useOpportunitySearch'
import useInsights from '../hooks/useInsights'
import useSearchHistory from '../hooks/useSearchHistory'

const tabs = ['Universities & Education', 'Jobs & Internships', 'Scholarships & Fellowships']

export default function StudentDashboard() {
  const parser = useResumeParser()
  const { opportunities, loading, search } = useOpportunitySearch()
  const { fetchInsights } = useInsights()
  const { history, addSearch } = useSearchHistory()
  const [activeTab, setActiveTab] = useState(tabs[1])
  const [profile, setProfile] = useState(() => JSON.parse(localStorage.getItem('ob_current_profile') || 'null'))

  useEffect(() => {
    if (profile) {
      search(profile, 'all').then((results) => addSearch({ timestamp: Date.now(), skills: profile.skills, type: 'all', resultCount: results.length }))
      fetchInsights(profile)
    }
  }, [profile])

  const filtered = useMemo(() => opportunities.filter((o) => {
    if (activeTab.includes('Universities')) return o.type === 'University'
    if (activeTab.includes('Jobs')) return ['Job', 'Internship'].includes(o.type)
    return ['Scholarship', 'Fellowship'].includes(o.type)
  }), [opportunities, activeTab])

  const onApply = (op) => {
    window.open(op.applyLink, '_blank')
    const fav = JSON.parse(localStorage.getItem('ob_favorites') || '[]')
    localStorage.setItem('ob_favorites', JSON.stringify([op, ...fav]))
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 lg:grid-cols-[320px,1fr]">
      <aside className="space-y-4"><ResumeUploadPanel mode="student" parserHook={parser} onProfileExtracted={setProfile} /></aside>
      <main className="space-y-4">
        <div className="rounded-xl bg-white p-4 shadow">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">Results for: {(profile?.skills || []).slice(0, 3).join(', ') || 'Upload resume'}</h2>
            <p className="text-sm text-slate-500">{opportunities.length} results</p>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto">{tabs.map((t) => <button key={t} onClick={() => setActiveTab(t)} className={`rounded-full px-3 py-1 text-sm ${activeTab === t ? 'bg-brand-primary text-white' : 'bg-slate-100'}`}>{t}</button>)}</div>
        </div>
        {loading ? <Loader label="AI Agent is searching global opportunities..." /> : (
          filtered.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map((o) => <OpportunityCard key={`${o.title}-${o.organization}`} opportunity={o} onApply={onApply} />)}</div> : <div className="rounded-xl bg-white p-8 text-center text-slate-500 shadow">No opportunities found.</div>
        )}
        <div className="rounded-xl bg-white p-4 shadow"><h3 className="mb-2 font-semibold">Search History</h3><div className="space-y-1 text-sm text-slate-600">{history.map((h) => <p key={h.timestamp}>{new Date(h.timestamp).toLocaleString()} · {h.resultCount} results</p>)}</div></div>
      </main>
    </div>
  )
}
