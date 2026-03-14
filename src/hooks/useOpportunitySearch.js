import { useState } from 'react'
import { searchOpportunities } from '../utils/aiAgent'

export default function useOpportunitySearch() {
  const [opportunities, setOpportunities] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const search = async (profileData, type = 'all') => {
    setLoading(true); setError('')
    try {
      const results = await searchOpportunities(profileData, type)
      setOpportunities(results)
      localStorage.setItem('ob_last_results', JSON.stringify(results))
      return results
    } catch (e) {
      setError(e.message)
      return []
    } finally { setLoading(false) }
  }

  return { opportunities, loading, error, search }
}
