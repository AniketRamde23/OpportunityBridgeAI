import { useState } from 'react'
import { extractTextFromFile } from '../utils/resumeReader'
import { parseResume } from '../utils/aiAgent'

export default function useResumeParser() {
  const [profile, setProfile] = useState(null)
  const [rawText, setRawText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const parseFile = async (file) => {
    setLoading(true); setError('')
    try {
      const text = await extractTextFromFile(file)
      setRawText(text)
      const parsed = await parseResume(text)
      setProfile(parsed)
      localStorage.setItem('ob_current_profile', JSON.stringify(parsed))
      return parsed
    } catch (e) {
      setError(e.message)
      return null
    } finally { setLoading(false) }
  }

  return { profile, rawText, loading, error, parseFile }
}
