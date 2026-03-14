import { useMemo, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import Button from '../components/ui/Button'
import Loader from '../components/ui/Loader'
import useATSScoring from '../hooks/useATSScoring'
import { mockATSResults } from '../utils/mockData'

export default function RecruiterDashboard() {
  const [requirements, setRequirements] = useState({ title: '', requiredSkills: [], experienceLevel: 'Entry', educationRequired: 'Any' })
  const [skillInput, setSkillInput] = useState('')
  const [files, setFiles] = useState([])
  const [expanded, setExpanded] = useState(null)
  const { results, loading, stats, runScreening } = useATSScoring()

  const { getRootProps, getInputProps } = useDropzone({ multiple: true, onDrop: (accepted) => setFiles((f) => [...f, ...accepted]), accept: { 'application/pdf': ['.pdf'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] } })
  const rows = useMemo(() => (results.length ? results : []), [results])

  return (
    <div className="mx-auto max-w-7xl space-y-4 px-4 py-6">
      <section className="rounded-xl bg-white p-4 shadow">
        <h2 className="mb-2 font-semibold">Job Requirements Input</h2>
        <input className="mb-2 w-full rounded border p-2" placeholder="Job Title" value={requirements.title} onChange={(e) => setRequirements({ ...requirements, title: e.target.value })} />
        <div className="flex gap-2"><input className="w-full rounded border p-2" placeholder="Add required skill" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} /><Button onClick={() => { if (!skillInput) return; setRequirements({ ...requirements, requiredSkills: [...requirements.requiredSkills, skillInput] }); setSkillInput('') }}>Add</Button></div>
        <div className="mt-2 flex flex-wrap gap-2">{requirements.requiredSkills.map((s) => <span key={s} className="rounded-full bg-indigo-100 px-2 py-1 text-xs">{s}</span>)}</div>
      </section>
      <section className="rounded-xl bg-white p-4 shadow">
        <h2 className="mb-2 font-semibold">Resume Upload for Candidates</h2>
        <div {...getRootProps()} className="rounded-xl border-2 border-dashed p-6 text-center"><input {...getInputProps()} />Drop candidate resumes here</div>
        <div className="mt-2 text-sm text-slate-600">{files.map((f) => <div key={f.name}>{f.name}</div>)}</div>
        <div className="mt-3 flex gap-2"><Button disabled={!requirements.title || !files.length} onClick={() => runScreening(files, requirements)}>Run ATS Screening</Button><Button variant="ghost" onClick={() => window.alert('Loaded demo resumes') || setFiles([])}>Screen New Batch</Button><Button variant="secondary" onClick={() => window.alert('Demo mode') || setFiles([])}>Use Sample Resumes</Button></div>
      </section>
      {loading && <Loader label={`AI is screening ${files.length} resumes...`} />}
      {!!rows.length && (
        <section className="rounded-xl bg-white p-4 shadow">
          <div className="mb-4 grid gap-2 md:grid-cols-4 text-center text-sm"><div>Total: {stats.total}</div><div>Shortlisted: {stats.shortlisted}</div><div>Good Match: {stats.review}</div><div>Low Match: {stats.rejected}</div></div>
          <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left"><th>Rank</th><th>Candidate</th><th>Score</th><th>Status</th></tr></thead><tbody>{rows.map((r, idx) => <>
            <tr key={r.candidateName+idx} onClick={() => setExpanded(expanded === idx ? null : idx)} className={`cursor-pointer border-t ${r.overallScore >= 75 ? 'bg-green-50' : r.overallScore >= 50 ? 'bg-amber-50' : 'bg-rose-50'}`}><td>{idx + 1}</td><td>{r.candidateName}</td><td>{r.overallScore}%</td><td>{r.shortlistStatus}</td></tr>
            {expanded === idx && <tr><td colSpan={4} className="p-2"><p className="text-xs">Matched: {r.matchedSkills?.join(', ')}</p><p className="text-xs">Missing: {r.missingSkills?.join(', ')}</p><p className="text-xs">{r.aiRecommendation}</p></td></tr>}
          </>)}</tbody></table></div>
          <Button className="mt-3" onClick={() => {
            const csv = ['Rank,Candidate,Score,Status', ...rows.map((r, i) => `${i + 1},${r.candidateName},${r.overallScore},${r.shortlistStatus}`)].join('\n')
            const blob = new Blob([csv], { type: 'text/csv' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ats_results_${requirements.title.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.csv`; a.click()
          }}>Export shortlist</Button>
        </section>
      )}
      {!rows.length && <Button variant="ghost" onClick={() => window.alert('Demo loaded') || console.log(mockATSResults)}>Preview sample results</Button>}
    </div>
  )
}
