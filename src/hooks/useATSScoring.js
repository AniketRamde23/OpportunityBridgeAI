import { useState } from 'react'
import { scoreMultipleResumes } from '../utils/aiAgent'

export default function useATSScoring() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [stats, setStats] = useState({ total: 0, shortlisted: 0, review: 0, rejected: 0 })

  const runScreening = async (resumeFiles, jobRequirements) => {
    setLoading(true); setError('')
    try {
      const screened = await scoreMultipleResumes(resumeFiles, jobRequirements)
      setResults(screened)
      setStats({
        total: screened.length,
        shortlisted: screened.filter((r) => r.overallScore >= 75).length,
        review: screened.filter((r) => r.overallScore >= 50 && r.overallScore < 75).length,
        rejected: screened.filter((r) => r.overallScore < 50).length
      })
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  return { results, loading, error, stats, runScreening }
}
