import { ArrowRight, LoaderCircle, RefreshCw, Search, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'
import { getStoreApiError, storeApi, type StoreProduct } from '../lib/store-api'

function getDisplayPrice(product: StoreProduct, now: number): number {
  if (!product.tags?.includes('sale') || product.salePrice == null) return product.price
  const startsAt = product.saleStartsAt ? new Date(product.saleStartsAt).getTime() : null
  const endsAt = product.saleEndsAt ? new Date(product.saleEndsAt).getTime() : null
  if (startsAt !== null && now < startsAt) return product.price
  if (endsAt !== null && now > endsAt) return product.price
  return product.salePrice
}

const sections = ['All', 'Men', 'Women', 'Kids']
const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A-Z' },
]

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState<StoreProduct[]>([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)
  const [now, setNow] = useState(0)
  const [search, setSearch] = useState(searchParams.get('q') ?? '')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [suggestions, setSuggestions] = useState<StoreProduct[]>([])
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  const section = searchParams.get('section') ?? 'All'
  const tag = searchParams.get('tag') ?? ''
  const sort = searchParams.get('sort') ?? 'newest'

  useEffect(() => {
    setSearch(searchParams.get('q') ?? '')
  }, [searchParams])

  useEffect(() => {
    let active = true
    async function loadProducts() {
      setIsLoading(true)
      setError('')
      setNow(Date.now())
      try {
        const { data } = await storeApi.get<{ products: StoreProduct[] }>('/products', {
          params: {
            q: searchParams.get('q') || undefined,
            section: section === 'All' ? undefined : section,
            tag: tag || undefined,
            sort,
          },
        })
        if (active) setProducts(data.products)
      } catch (requestError) {
        if (active) setError(getStoreApiError(requestError))
      } finally {
        if (active) setIsLoading(false)
      }
    }
    void loadProducts()
    return () => { active = false }
  }, [reloadKey, searchParams, section, sort, tag])

  useEffect(() => {
    const query = search.trim()
    if (!query) {
      setSuggestions([])
      return
    }

    let active = true
    const timeout = window.setTimeout(async () => {
      try {
        const { data } = await storeApi.get<{ products: StoreProduct[] }>('/products', {
          params: { q: query, sort: 'newest' },
        })
        if (active) setSuggestions(data.products.slice(0, 6))
      } catch {
        if (active) setSuggestions([])
      }
    }, 220)

    return () => {
      active = false
      window.clearTimeout(timeout)
    }
  }, [search])

  const activeFilters = useMemo(
    () => [section !== 'All' ? section : '', tag === 'sale' ? 'Sale' : tag === 'new-arrival' ? 'New arrivals' : ''].filter(Boolean),
    [section, tag],
  )

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'All') next.delete(key)
    else next.set(key, value)
    setSearchParams(next)
  }

  function submitSearch(event: React.FormEvent) {
    event.preventDefault()
    updateParam('q', search.trim())
    setIsSearchFocused(false)
  }

  function chooseSuggestion(product: StoreProduct) {
    setSearch(product.name)
    updateParam('q', product.name)
    setIsSearchFocused(false)
  }

  function clearFilters() {
    setSearch('')
    setSearchParams({})
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Shop Zayra clothing, new arrivals, sale pieces, and curated collections."
        title="Shop Products | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-16 pt-7 sm:px-6 md:px-9 md:pt-10">
        <section className="flex flex-col justify-between gap-6 border-b border-stone-300 pb-7 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">The Zayra store</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Shop all products</h1>
          </div>
          <form className="relative w-full md:max-w-[420px]" onSubmit={submitSearch} role="search">
            <label className="sr-only" htmlFor="products-search">Search products</label>
            <input
              className="h-12 w-full rounded-full border border-stone-200 bg-white pl-5 pr-12 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-400"
              id="products-search"
              onChange={(event) => setSearch(event.target.value)}
              onBlur={() => window.setTimeout(() => setIsSearchFocused(false), 150)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search by name or brand"
              value={search}
            />
            <button aria-label="Search" className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-neutral-950 text-white" type="submit">
              <Search size={15} />
            </button>
            {isSearchFocused && search.trim() && suggestions.length > 0 && (
              <div
                aria-label="Search suggestions"
                className="absolute inset-x-0 top-[52px] z-30 overflow-hidden rounded-2xl border border-stone-200 bg-white p-2 shadow-xl"
                role="listbox"
              >
                {suggestions.map((product) => (
                  <button
                    className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition hover:bg-stone-100"
                    key={product._id}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => chooseSuggestion(product)}
                    role="option"
                    type="button"
                  >
                    <img
                      alt=""
                      className="h-12 w-12 shrink-0 rounded-lg bg-stone-100 object-cover"
                      src={product.imageUrl}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{product.name}</span>
                      {product.brand && (
                        <span className="mt-0.5 block text-xs text-neutral-500">{product.brand}</span>
                      )}
                    </span>
                    <span className="text-sm font-semibold">${getDisplayPrice(product, now).toFixed(2)}</span>
                  </button>
                ))}
              </div>
            )}
          </form>
        </section>

        <div className="mt-7 grid gap-8 lg:grid-cols-[210px_minmax(0,1fr)]">
          <aside className={`${filtersOpen ? 'block' : 'hidden'} lg:block`}>
            <div className="rounded-2xl border border-stone-200 bg-white p-5 lg:sticky lg:top-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Filters</h2>
                <button aria-label="Close filters" className="lg:hidden" onClick={() => setFiltersOpen(false)} type="button">
                  <X size={18} />
                </button>
              </div>
              <fieldset className="mt-6">
                <legend className="text-xs font-medium text-neutral-500">Shop by</legend>
                <div className="mt-3 space-y-1">
                  {sections.map((option) => (
                    <button
                      aria-pressed={section === option}
                      className={`flex w-full items-center justify-between border-b py-2.5 text-left text-sm transition ${section === option ? 'border-neutral-950 font-semibold' : 'border-transparent text-neutral-600 hover:text-neutral-950'}`}
                      key={option}
                      onClick={() => updateParam('section', option)}
                      type="button"
                    >
                      {option}
                      {section === option && <ArrowRight size={14} />}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="mt-7">
                <legend className="text-xs font-medium text-neutral-500">Collections</legend>
                <div className="mt-3 space-y-1">
                  {[{ value: '', label: 'All products' }, { value: 'new-arrival', label: 'New arrivals' }, { value: 'sale', label: 'Sale' }].map((option) => (
                    <button
                      aria-pressed={tag === option.value}
                      className={`flex w-full items-center justify-between border-b py-2.5 text-left text-sm transition ${tag === option.value ? 'border-neutral-950 font-semibold' : 'border-transparent text-neutral-600 hover:text-neutral-950'}`}
                      key={option.label}
                      onClick={() => updateParam('tag', option.value)}
                      type="button"
                    >
                      {option.label}
                      {tag === option.value && <ArrowRight size={14} />}
                    </button>
                  ))}
                </div>
              </fieldset>
              {(activeFilters.length > 0 || searchParams.get('q')) && (
                <button className="mt-6 text-xs font-medium underline underline-offset-4" onClick={clearFilters} type="button">
                  Clear all
                </button>
              )}
            </div>
          </aside>

          <section aria-busy={isLoading} aria-labelledby="products-grid-title">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button className="inline-flex h-10 items-center gap-2 rounded-full border border-stone-300 bg-white px-4 text-sm lg:hidden" onClick={() => setFiltersOpen(true)} type="button">
                  <SlidersHorizontal size={15} /> Filters
                </button>
                <h2 className="text-sm text-neutral-500" id="products-grid-title">
                  {!isLoading && !error ? `${products.length} ${products.length === 1 ? 'product' : 'products'}` : 'Products'}
                </h2>
              </div>
              <label className="flex items-center gap-2 text-xs text-neutral-500">
                Sort
                <select
                  className="h-10 rounded-full border border-stone-300 bg-white px-4 pr-8 text-sm text-neutral-950 outline-none"
                  onChange={(event) => updateParam('sort', event.target.value)}
                  value={sort}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
            </div>

            {isLoading ? (
              <div aria-label="Loading products" className="grid min-h-[420px] place-items-center" role="status">
                <LoaderCircle className="animate-spin text-neutral-500" size={30} />
              </div>
            ) : error ? (
              <div className="rounded-[24px] border border-red-100 bg-white px-6 py-12 text-center">
                <p className="text-sm text-red-700" role="alert">{error}</p>
                <button className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white" onClick={() => setReloadKey((key) => key + 1)} type="button">
                  <RefreshCw size={15} /> Try again
                </button>
              </div>
            ) : products.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
                <h3 className="text-lg font-semibold">No products found</h3>
                <p className="mt-2 text-sm text-neutral-500">Try another search or clear your filters.</p>
                <button className="mt-5 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white" onClick={clearFilters} type="button">View all products</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => {
                  const displayPrice = getDisplayPrice(product, now)
                  const isOnSale = displayPrice < product.price
                  return (
                    <Link
                      aria-label={`View ${product.name} product details`}
                      className="group min-w-0 overflow-hidden rounded-[20px] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/70"
                      key={product._id}
                      to={`/product/${encodeURIComponent(product.slug)}`}
                    >
                      <article>
                        <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
                          {product.tags?.includes('new-arrival') && (
                            <span className="absolute left-3 top-3 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide">New</span>
                          )}
                          {isOnSale && (
                            <span className="absolute right-3 top-3 z-10 rounded-full bg-neutral-950 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">Sale</span>
                          )}
                          <img alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" src={product.imageUrl} />
                        </div>
                        <div className="p-3 sm:p-4">
                          {product.brand && <p className="mb-1 text-[10px] uppercase tracking-[0.14em] text-neutral-400">{product.brand}</p>}
                          <h3 className="line-clamp-2 min-h-10 text-sm font-medium leading-5 sm:text-base">{product.name}</h3>
                          <div className="mt-2 flex items-center gap-2 text-sm">
                            <span className="font-semibold">${displayPrice.toFixed(2)}</span>
                            {isOnSale && <span className="text-xs text-neutral-400 line-through">${product.price.toFixed(2)}</span>}
                          </div>
                        </div>
                      </article>
                    </Link>
                  )
                })}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
