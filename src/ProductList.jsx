import React, { useState } from 'react'
import useProducts from './useProducts'
import ProductTable from './ProductTable'

export default function ProductList() {
  const { products, loading, error, reload } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(products.map(p => p.category))]
  const query = search.trim().toLowerCase()
  const matches = products.filter(p =>
    p.name.toLowerCase().includes(query) &&
    (category === 'All' || p.category === category)
  )

  return (
    <section id="catalog">
      <header>
        <h2>Products</h2>
        <button disabled={loading} onClick={reload}>
          {error ? 'Retry' : 'Reload'}
        </button>
      </header>
      {loading ? <p role="status">Loading products…</p>
        : error ? <p role="alert">{error}</p>
        : <>
            <div className="filters">
              <label>Search by name
                <input type="search" placeholder="Search products"
                  value={search} onChange={e => setSearch(e.target.value)} />
              </label>
              <label>Category
                <select value={category}
                  onChange={e => setCategory(e.target.value)}>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </label>
            </div>
            {matches.length ? <ProductTable data={matches} />
              : <p role="status">No products found. Try another filter.</p>}
          </>}
    </section>
  )
}
