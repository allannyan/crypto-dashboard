function formatCurrency(value) {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export default function PriceCard({ coin }) {
  const isPositive = coin.change24h >= 0

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold">{coin.name}</span>
          <span className="text-sm text-muted">{coin.symbol}</span>
        </div>
        <span
          className={`text-sm font-medium px-2 py-0.5 rounded ${
            isPositive ? 'bg-green/15 text-green' : 'bg-red/15 text-red'
          }`}
        >
          {isPositive ? '+' : ''}
          {coin.change24h.toFixed(2)}%
        </span>
      </div>

      <div className="text-3xl md:text-4xl font-bold mb-5">
        ${coin.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-xs text-muted mb-1">Market Cap</div>
          <div className="text-sm font-medium">{formatCurrency(coin.marketCap)}</div>
        </div>
        <div>
          <div className="text-xs text-muted mb-1">24h Volume</div>
          <div className="text-sm font-medium">{formatCurrency(coin.volume24h)}</div>
        </div>
      </div>
    </div>
  )
}
