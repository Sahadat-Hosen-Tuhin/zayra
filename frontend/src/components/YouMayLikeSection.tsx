import { useEffect, useState } from 'react'
import { LoaderCircle, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getStoreApiError, storeApi, type StoreProduct } from '../lib/store-api'

function getDisplayPrice(product: StoreProduct, now: number): number {
  if (!product.tags.includes('sale') || product.salePrice == null) return product.price

  const startsAt = product.saleStartsAt ? new Date(product.saleStartsAt).getTime() : null
  const endsAt = product.saleEndsAt ? new Date(product.saleEndsAt).getTime() : null
  if (startsAt !== null && now < startsAt) return product.price
  if (endsAt !== null && now > endsAt) return product.price
  return product.salePrice
}

export default function YouMayLikeSection({ slug }: { slug: string }) {
  const [products, setProducts] = useState<StoreProduct[]>([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)
  const [now, setNow] = useState(0)

  useEffect(() => {
    let active = true

    async function loadRecommendations() {
      setIsLoading(true)
      setError('')
      setNow(Date.now())
      try {
        const { data } = await storeApi.get<{ products: StoreProduct[] }>(
          `/products/${encodeURIComponent(slug)}/recommended`,
        )
        if (active) setProducts(data.products.slice(0, 3))
      } catch (requestError) {
        if (active) setError(getStoreApiError(requestError))
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void loadRecommendations()
    return () => {
      active = false
    }
  }, [reloadKey, slug])

  return (
    <section
      aria-busy={isLoading}
      aria-labelledby="you-may-like-title"
      className="mx-auto mt-16 w-full max-w-[1200px] border-t border-stone-200 pt-10 sm:mt-20 sm:pt-12"
    >
      <h2
        className="mb-6 text-2xl font-medium tracking-tight text-neutral-950 sm:text-3xl"
        id="you-may-like-title"
      >
        You may like
      </h2>

      {isLoading ? (
        <div
          aria-label="Loading recommendations"
          className="grid min-h-48 place-items-center"
          role="status"
        >
          <LoaderCircle className="animate-spin text-neutral-500" size={26} />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-100 bg-white px-5 py-8 text-center">
          <p className="text-sm text-red-700" role="alert">{error}</p>
          <button
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-neutral-950 px-4 text-sm font-medium text-white transition hover:bg-neutral-800"
            onClick={() => setReloadKey((key) => key + 1)}
            type="button"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      ) : products.length === 0 ? (
        <p className="text-sm text-neutral-500">No recommendations available yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {products.map((product) => {
            const displayPrice = getDisplayPrice(product, now)
            const isOnSale = displayPrice < product.price

            return (
              <Link
                aria-label={`View ${product.name} product details`}
                className="group block overflow-hidden rounded-xl bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                key={product._id}
                to={`/product/${encodeURIComponent(product.slug)}`}
              >
                <article>
                  <div className="relative aspect-square overflow-hidden bg-white">
                    {product.tags.includes('new-arrival') && (
                      <span className="absolute left-3 top-3 z-10 text-[11px] text-neutral-500">
                        New
                      </span>
                    )}
                    <img
                      alt={product.name}
                      className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                      src={product.imageUrl}
                    />
                  </div>
                  <div className="space-y-1 px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
                    <h3 className="line-clamp-2 text-sm font-medium text-neutral-950 sm:text-base">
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
