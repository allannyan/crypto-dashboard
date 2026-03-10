import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { time, price } = payload[0].payload
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 text-sm">
      <div className="text-muted">{new Date(time).toLocaleDateString()}</div>
      <div className="font-semibold">
        ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </div>
    </div>
  )
}

export default function PriceChart({ coin }) {
  const sampled = coin.chart.filter((_, i) => i % 4 === 0)
  const styles = getComputedStyle(document.documentElement)
  const gridColor = styles.getPropertyValue('--theme-grid').trim()
  const tickColor = styles.getPropertyValue('--theme-tick').trim()
  const strokeColor = styles.getPropertyValue('--theme-chart-stroke').trim()

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="text-sm text-muted mb-3">{coin.symbol} — 7 Day Price</div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={sampled}>
          <defs>
            <linearGradient id={`gradient-${coin.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity={0.3} />
              <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis
            dataKey="time"
            tickFormatter={formatDate}
            tick={{ fill: tickColor, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={['auto', 'auto']}
            tick={{ fill: tickColor, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={65}
            tickFormatter={(v) =>
              v >= 1000 ? `$${(v / 1000).toFixed(1)}k` : `$${v.toFixed(0)}`
            }
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="price"
            stroke={strokeColor}
            strokeWidth={2}
            fill={`url(#gradient-${coin.id})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
