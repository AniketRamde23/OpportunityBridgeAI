import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Rocket, Upload } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const steps = [
  { icon: Upload, text: 'Upload Resume (PDF/DOCX)' },
  { icon: Rocket, text: 'AI Extracts Your Skills & Profile' },
  { icon: GraduationCap, text: 'Get Matched with Global Opportunities' },
  { icon: Briefcase, text: 'Apply with One Click' }
]

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <section className="relative rounded-3xl bg-gradient-to-br from-indigo-600 to-emerald-500 p-10 text-white">
        <h1 className="text-4xl font-extrabold">From Resume to Opportunity — Education, Jobs, and Global Mobility</h1>
        <p className="mt-3 max-w-2xl">Upload your resume and let AI match you with global scholarships, universities, jobs, and internships in seconds.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/student"><Button size="lg" className="bg-white text-indigo-700">I&apos;m a Student / Professional</Button></Link>
          <Link to="/recruiter"><Button size="lg" variant="secondary">I&apos;m a Recruiter</Button></Link>
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-4">{steps.map((s, i) => <motion.div key={s.text} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}><Card><s.icon className="mb-2 text-brand-primary" /><p className="text-sm">{s.text}</p></Card></motion.div>)}</section>

      <section className="mt-8 grid gap-4 rounded-xl bg-white p-4 shadow md:grid-cols-4 text-center text-sm font-semibold text-brand-muted">
        <div>4 Opportunity Types</div><div>AI-Powered Matching</div><div>Resume ATS Scoring</div><div>Real-Time Web Search</div>
      </section>
    </div>
  )
}
