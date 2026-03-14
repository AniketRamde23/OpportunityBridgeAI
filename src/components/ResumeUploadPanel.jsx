import { useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, CheckCircle2 } from 'lucide-react'
import Button from './ui/Button'
import Loader from './ui/Loader'

export default function ResumeUploadPanel({ mode = 'student', onProfileExtracted, parserHook }) {
  const [skillsInput, setSkillsInput] = useState('')
  const { profile, loading, parseFile } = parserHook

  const onDrop = async (acceptedFiles) => {
    if (!acceptedFiles.length) return
    const parsed = await parseFile(acceptedFiles[0])
    if (parsed) onProfileExtracted?.(parsed)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt']
    },
    multiple: mode === 'recruiter'
  })

  return (
    <div className="rounded-2xl bg-white p-4 shadow-md">
      <div {...getRootProps()} className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition ${isDragActive ? 'animate-pulse border-brand-primary bg-indigo-50' : 'border-slate-300'}`}>
        <input {...getInputProps()} />
        <Upload className="mx-auto mb-2 text-brand-primary" />
        <p className="text-sm">Drag & drop your resume or click to browse</p>
      </div>
      {loading && <Loader label="Parsing your resume..." messages={['Searching global databases...', 'Analyzing skill compatibility...', 'Finding best matches...', 'Almost ready...']} />}
      {profile && (
        <div className="mt-4 rounded-xl border p-4">
          <div className="mb-2 flex items-center gap-2 font-semibold"><CheckCircle2 className="text-green-500" size={16} /> {profile.name || 'Candidate'}</div>
          <p className="text-sm text-slate-600">🎓 {profile.degree} | CGPA: {profile.cgpa ?? 'N/A'}</p>
          <p className="text-sm text-slate-600">💼 Experience: {profile.experienceYears || 0} yr</p>
          <div className="mt-2 flex flex-wrap gap-2">{(profile.skills || []).map((s) => <span key={s} className="rounded-full bg-indigo-100 px-2 py-1 text-xs text-indigo-700">{s}</span>)}</div>
          <p className="mt-2 text-xs text-slate-500">Keywords extracted: {(profile.keywords || []).length}</p>
          <input value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} placeholder="Edit skills (comma separated)" className="mt-3 w-full rounded border p-2 text-sm" />
          <Button className="mt-2 w-full">Find Opportunities</Button>
        </div>
      )}
    </div>
  )
}
