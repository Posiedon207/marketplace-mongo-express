import React, { useEffect, useMemo, useState } from 'react'
import { api } from '../api'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  useEffect(() => {
    api.listProducts()
      .then(setItems)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    return items.filter(p => {
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || p.title.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)
      const matchesMin = minPrice === '' || p.price >= Number(minPrice)
      const matchesMax = maxPrice === '' || p.price <= Number(maxPrice)
      return matchesQuery && matchesMin && matchesMax
    })
  }, [items, query, minPrice, maxPrice])

  if (loading) return (
    <div className="grid place-items-center min-h-[50vh]">
      <span className="loading loading-ring loading-lg text-primary" />
    </div>
  )
  
  if (error) return (
    <div className="alert alert-error shadow-lg">
      <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      <span>{error}</span>
    </div>
  )

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="hero min-h-[200px] rounded-2xl border border-base-300 shadow-xl bg-gradient-to-br from-base-200 to-base-100">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Discover Unique Items</h1>
            <p className="py-4 opacity-70 text-lg">Curated deals from people near you. Buy and sell with confidence.</p>
            
            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
              <input className="input input-bordered w-full" placeholder="Search by title or description" value={query} onChange={e=>setQuery(e.target.value)} />
              <input type="number" min="0" step="0.01" className="input input-bordered" placeholder="Min price" value={minPrice} onChange={e=>setMinPrice(e.target.value)} />
              <input type="number" min="0" step="0.01" className="input input-bordered" placeholder="Max price" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} />
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="alert alert-info shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span>No items match your filters. Try adjusting the search or price range.</span>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
        </div>
      )}
    </div>
  )
}
