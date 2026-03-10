export default function Header({ lastUpdated, dark, onToggleTheme }) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
          <span className="text-bg font-bold text-sm">C</span>
        </div>
        <h1 className="text-xl font-semibold">Crypto Dashboard</h1>
      </div>
      <div className="flex items-center gap-4">
        {lastUpdated && (
          <span className="text-sm text-muted hidden sm:inline">
            Updated {lastUpdated.toLocaleTimeString()}
          </span>
        )}
        <button
          onClick={onToggleTheme}
          className="w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center text-lg hover:border-accent transition-colors cursor-pointer"
          aria-label="Toggle theme"
        >
          {dark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
