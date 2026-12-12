import { useEffect, useRef, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getStoreApiError, storeApi, type StoreProduct } from '../lib/store-api'
import ProductSecShimmerUI from './product-sec-shimmer-ui'
import './product-section.css'

function getDisplayPrice(product: StoreProduct, now: number): number {
  if (!product.tags.includes('sale') || product.salePrice == null) return product.price

  const saleStartsAt = product.saleStartsAt ? new Date(product.saleStartsAt).getTime() : null
  const saleEndsAt = product.saleEndsAt ? new Date(product.saleEndsAt).getTime() : null
  if (saleStartsAt !== null && now < saleStartsAt) return product.price
  if (saleEndsAt !== null && now > saleEndsAt) return product.price
  return product.salePrice
}

export default function ProductSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [products, setProducts] = useState<StoreProduct[]>([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)
  const [now, setNow] = useState(0)
  const [hasEnteredViewport, setHasEnteredViewport] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredViewport(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let active = true

    async function loadProducts() {
      setIsLoading(true)
      setError('')
      setNow(Date.now())
      try {
        const { data } = await storeApi.get<{ products: StoreProduct[] }>(
          '/products/latest',
        )
        if (active) setProducts(data.products)
      } catch (requestError) {
        if (active) setError(getStoreApiError(requestError))
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void loadProducts()
    return () => {
      active = false
    }
  }, [reloadKey])

  return (
    <section
      aria-labelledby="product-section-title"
      aria-busy={isLoading}
      className={`product-section mx-auto mt-12 w-full max-w-[1600px] px-4 pb-8 sm:px-6 md:px-9${hasEnteredViewport ? ' product-section--entered' : ''}`}
      ref={sectionRef}
    >
      <header className="product-section__header mb-8 text-center">
        <h2
          className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl"
          id="product-section-title"
        >
          Our Products
        </h2>
        <p className="mt-2 text-sm text-neutral-500">Recently added shirts!</p>
      </header>

      {isLoading ? (
        <ProductSecShimmerUI />
      ) : error ? (
        <div className="rounded-2xl border border-red-100 bg-white px-5 py-10 text-center">
          <p className="text-sm text-red-700" role="alert">{error}</p>
          <button
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-neutral-950 px-4 text-sm font-medium text-white transition hover:bg-neutral-800"
            onClick={() => setReloadKey((key) => key + 1)}
            type="button"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      ) : products.length === 0 ? (
        <p className="rounded-2xl bg-white px-5 py-12 text-center text-sm text-neutral-500">
          New products will appear here soon.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3">
          {products.slice(0, 6).map((product) => {
            const displayPrice = getDisplayPrice(product, now)
            const isOnSale = displayPrice < product.price

            return (
              <Link
                aria-label={`View ${product.name} product details`}
                className="product-section__card group block overflow-hidden rounded-2xl bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                key={product._id}
                to={`/product/${encodeURIComponent(product.slug)}`}
              >
                <article>
                  <div className="aspect-square overflow-hidden bg-white">
                    <img
                      alt={product.name}
                      className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                      src={product.imageUrl}
                    />
                  </div>
                  <div className="space-y-1 px-4 pb-4 pt-1 sm:px-5 sm:pb-5">
                    <h3 className="line-clamp-2 text-base font-medium text-neutral-950">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-neutral-950">
                        ${displayPrice.toFixed(2)}
                      </span>
                      {isOnSale && (
                        <span className="text-xs text-neutral-400 line-through">
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}
