import { useEffect, useState } from 'react'

export default function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    async function load() {
      setLoading(true)
      setError('')
      try {
        const response = await fetch('/api/products', { signal })
        if (!response.ok) throw new Error('Request failed')
        const data = await response.json()
        if (!Array.isArray(data)) throw new Error('Invalid data')
        setProducts(data)
      } catch {
        if (!signal.aborted) {
          setError('Could not load products. Please try again.')
        }
      } finally {
        if (!signal.aborted) setLoading(false)
      }
    }
    load()
    return () => controller.abort()
  }, [attempt])

  return { products, loading, error,
    reload: () => setAttempt(n => n + 1) }
}
