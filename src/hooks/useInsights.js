import { useState } from 'react'
import { generateInsights } from '../utils/aiAgent'

export default function useInsights() {
  const [insights, setInsights] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchInsights = async (profileData) => {
    setLoading(true)
    try { setInsights(await generateInsights(profileData)) } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  return { insights, loading, error, fetchInsights }
}
