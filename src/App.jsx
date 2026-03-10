import { useState, useEffect } from 'react'
import Header from './components/Header'
import StatsGrid from './components/StatsGrid'
import { useCryptoData } from './hooks/useCryptoData'

function App() {
  const { data, loading, error, lastUpdated } = useCryptoData()
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : true
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen bg-bg text-text">
      <Header lastUpdated={lastUpdated} dark={dark} onToggleTheme={() => setDark(!dark)} />
      <main className="max-w-6xl mx-auto">
        {loading && !data && (
          <div className="flex items-center justify-center h-64">
            <div className="text-muted text-lg">Loading prices...</div>
          </div>
        )}
        {error && !data && (
          <div className="flex items-center justify-center h-64">
            <div className="text-red text-lg">Error: {error}</div>
          </div>
        )}
        {data && <StatsGrid coins={data} />}
      </main>
    </div>
  )
}

export default App
