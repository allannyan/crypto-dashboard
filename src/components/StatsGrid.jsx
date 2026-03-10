import PriceCard from './PriceCard'
import PriceChart from './PriceChart'

export default function StatsGrid({ coins }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {coins.map((coin) => (
        <div key={coin.id} className="flex flex-col gap-4">
          <PriceCard coin={coin} />
          <PriceChart coin={coin} />
        </div>
      ))}
    </div>
  )
}
