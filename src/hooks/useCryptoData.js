import { useState, useEffect, useCallback } from 'react'

const COINS = ['bitcoin', 'ethereum']
const REFRESH_INTERVAL = 30000

export function useCryptoData() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      const [priceRes, ...chartResponses] = await Promise.all([
        fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${COINS.join(',')}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`
        ),
        ...COINS.map((coin) =>
          fetch(
            `https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=7`
          )
        ),
      ])

      if (!priceRes.ok) throw new Error('Failed to fetch prices')

      const priceData = await priceRes.json()
      const chartData = await Promise.all(
        chartResponses.map(async (res) => {
          if (!res.ok) throw new Error('Failed to fetch chart data')
          return res.json()
        })
      )

      const coins = COINS.map((coin, i) => ({
        id: coin,
        name: coin === 'bitcoin' ? 'Bitcoin' : 'Ethereum',
        symbol: coin === 'bitcoin' ? 'BTC' : 'ETH',
        price: priceData[coin].usd,
        change24h: priceData[coin].usd_24h_change,
        marketCap: priceData[coin].usd_market_cap,
        volume24h: priceData[coin].usd_24h_vol,
        chart: chartData[i].prices.map(([timestamp, price]) => ({
          time: timestamp,
          price,
        })),
      }))

      setData(coins)
      setError(null)
      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, REFRESH_INTERVAL)
    return () => clearInterval(interval)
  }, [fetchData])

  return { data, loading, error, lastUpdated }
}
