import { useEffect, useState } from 'react'

export default function useSearchHistory() {
  const [history, setHistory] = useState([])
  useEffect(() => { setHistory(JSON.parse(localStorage.getItem('ob_search_history') || '[]')) }, [])

  const addSearch = (entry) => {
    const next = [entry, ...history].slice(0, 5)
    setHistory(next)
    localStorage.setItem('ob_search_history', JSON.stringify(next))
  }
  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem('ob_search_history')
  }
  return { history, addSearch, clearHistory }
}
