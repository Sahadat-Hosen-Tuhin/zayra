import { useEffect, useState } from 'react'
import { LoaderCircle, Minus, Plus, RefreshCw } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'
import YouMayLikeSection from '../components/YouMayLikeSection'
import { getSiteUrl } from '../lib/seo'
import {
  getStoreApiError,
  storeApi,
  type StoreProductDetails,
  type StoreProductVariant,
} from '../lib/store-api'

function getDisplayPrice(product: StoreProductDetails, now: number): number {
  if (!product.tags.includes('sale') || product.salePrice == null) return product.price

  const startsAt = product.saleStartsAt ? new Date(product.saleStartsAt).getTime() : null
  const endsAt = product.saleEndsAt ? new Date(product.saleEndsAt).getTime() : null
  if (startsAt !== null && now < startsAt) return product.price
  if (endsAt !== null && now > endsAt) return product.price
  return product.salePrice
}

function getVariant(
  variants: StoreProductVariant[],
  size: string,
  colorName: string | undefined,
): StoreProductVariant | undefined {
  return variants.find(
    (variant) =>
      variant.size === size &&
      variant.colorName.toLowerCase() === colorName?.toLowerCase(),
  )
}

export default function ProductPage() {
  const { slug = '' } = useParams()
  return <ProductDetails key={slug} slug={slug} />
}

function ProductDetails({ slug }: { slug: string }) {
  const [product, setProduct] = useState<StoreProductDetails | null>(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [cartMessage, setCartMessage] = useState('')
  const [now, setNow] = useState(0)

  useEffect(() => {
    let active = true

    async function loadProduct() {
      setIsLoading(true)
      setError('')
      setNow(Date.now())
      try {
        const { data } = await storeApi.get<{ product: StoreProductDetails }>(
          `/products/${encodeURIComponent(slug)}`,
        )
        if (active) setProduct(data.product)
      } catch (requestError) {
        if (active) setError(getStoreApiError(requestError))
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void loadProduct()
    return () => {
      active = false
    }
  }, [reloadKey, slug])

  const displayPrice = product ? getDisplayPrice(product, now) : 0
  const color =
    product?.colors.find(
      (option) => option.name.toLowerCase() === selectedColor.toLowerCase(),
    ) ?? product?.colors[0]
  const size =
    product?.sizeType === 'free-size'
      ? 'Free Size'
      : selectedSize
  const selectedVariant =
    product && size ? getVariant(product.variants, size, color?.name) : undefined
  const availableSizes =
    product?.sizeType === 'free-size'
      ? ['Free Size']
      : product?.sizes.length
        ? product.sizes
        : [...new Set(product?.variants.map((variant) => variant.size) ?? [])]
  const sortedImages = product
    ? [...product.images].sort(
        (first, second) => Number(Boolean(second.isPrimary)) - Number(Boolean(first.isPrimary)),
      )
    : []
  const effectivePrice =
    displayPrice + (selectedVariant?.extraPrice ?? 0)
  const canAddToCart =
    Boolean(selectedVariant) &&
    (selectedVariant?.stock ?? 0) > 0 &&
    quantity <= (selectedVariant?.stock ?? 0)
  const totalStock =
    product?.variants.reduce((total, variant) => total + variant.stock, 0) ?? 0
  const productUrl = product
    ? `${getSiteUrl()}/product/${encodeURIComponent(product.slug)}`
    : undefined
  const productStructuredData = product
    ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: sortedImages.map((image) => image.url),
        brand: product.brand
          ? { '@type': 'Brand', name: product.brand }
          : undefined,
        category: product.type,
        url: productUrl,
        offers: {
          '@type': 'Offer',
          url: productUrl,
          priceCurrency: 'USD',
          price: getDisplayPrice(product, now).toFixed(2),
          availability:
            totalStock > 0
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          itemCondition: 'https://schema.org/NewCondition',
        },
      }
    : undefined

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description={
          product?.description ||
          'Explore clothing and curated collections from Zayra.'
        }
        image={sortedImages[0]?.url ?? product?.imageUrl}
        noindex={isLoading || Boolean(error) || !product}
        structuredData={productStructuredData}
        title={product ? `${product.name} | Zayra` : 'Product details | Zayra'}
        type={product ? 'product' : 'website'}
      />
      <Header />
      <main className="mx-auto w-full max-w-[1600px] flex-1 px-3 py-5 sm:px-6 lg:px-8">
        {isLoading ? (
          <div
            aria-label="Loading product"
            className="grid min-h-[60vh] place-items-center"
            role="status"
          >
            <LoaderCircle className="animate-spin text-neutral-500" size={30} />
          </div>
        ) : error ? (
          <section className="mx-auto mt-16 max-w-lg rounded-2xl bg-white px-6 py-12 text-center">
            <h1 className="text-xl font-semibold">Could not load this product</h1>
            <p className="mt-2 text-sm text-neutral-500" role="alert">{error}</p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-neutral-950 px-4 text-sm font-medium text-white hover:bg-neutral-800"
                onClick={() => setReloadKey((key) => key + 1)}
                type="button"
              >
                <RefreshCw size={15} />
                Try again
              </button>
              <Link
                className="inline-flex h-10 items-center rounded-xl border border-stone-200 px-4 text-sm font-medium hover:bg-stone-50"
                to="/"
              >
                Back to store
              </Link>
            </div>
          </section>
        ) : product ? (
          <>
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-neutral-500">
              <Link className="hover:text-neutral-950" to="/">Shop</Link>
              {product.sections[0] && (
                <>
                  <span className="mx-2">/</span>
                  <span>{product.sections[0]}</span>
                </>
              )}
              {product.type && (
                <>
                  <span className="mx-2">/</span>
                  <span>{product.type}</span>
                </>
              )}
            </nav>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(300px,0.42fr)_minmax(0,1fr)] lg:gap-8">
              <div className="space-y-12 lg:sticky lg:top-6 lg:self-start">
                <section aria-labelledby="product-title" className="bg-white p-1 sm:p-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="mb-2 text-xs text-neutral-500">
                        {[product.brand, product.sections.join(', '), product.type]
                          .filter(Boolean)
                          .join(' / ')}
                      </p>
                      <h1
                        className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl"
                        id="product-title"
                      >
                        {product.name}
                      </h1>
                    </div>
                    <div className="shrink-0 text-right">
                      {displayPrice < product.price && (
                        <p className="text-sm text-neutral-400 line-through">
                          ${product.price.toFixed(2)}
                        </p>
                      )}
                      <p className="text-2xl font-medium tracking-tight sm:text-3xl">
                        ${effectivePrice.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {product.sizeType !== 'free-size' && (
                    <fieldset className="mt-7">
                      <legend className="mb-3 text-xs font-medium text-neutral-600">Size</legend>
                      <div className="flex flex-wrap gap-1">
                        {availableSizes.map((option) => {
                          const variant = getVariant(product.variants, option, color?.name)
                          const unavailable = !variant || variant.stock < 1
                          return (
                            <button
                              aria-pressed={selectedSize === option}
                              className={`min-w-9 border-b px-2 py-1.5 text-xs transition ${
                                selectedSize === option
                                  ? 'border-neutral-950 font-semibold text-neutral-950'
                                  : 'border-transparent text-neutral-600 hover:text-neutral-950'
                              } disabled:cursor-not-allowed disabled:text-neutral-300 disabled:line-through`}
                              disabled={unavailable}
                              key={option}
                              onClick={() => {
                                setSelectedSize(option)
                                setQuantity(1)
                                setCartMessage('')
                              }}
                              type="button"
                            >
                              {option}
                            </button>
                          )
                        })}
                      </div>
                    </fieldset>
                  )}

                  {product.colors.length > 0 && (
                    <fieldset className="mt-5">
                      <legend className="mb-3 text-xs font-medium text-neutral-600">
                        Color{color ? ` · ${color.name}` : ''}
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {product.colors.map((option) => (
                          <button
                            aria-label={`Select color ${option.name}`}
                            aria-pressed={color?.name === option.name}
                            className={`h-7 w-7 rounded-sm border bg-white p-0.5 ${
                              color?.name === option.name
                                ? 'border-neutral-950 ring-1 ring-neutral-950 ring-offset-1'
                                : 'border-stone-300'
                            }`}
                            key={option.name}
                            onClick={() => {
                              setSelectedColor(option.name)
                              setSelectedSize('')
                              setQuantity(1)
                              setCartMessage('')
                            }}
                            style={{ backgroundColor: option.hex }}
                            type="button"
                          />
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {product.sizeType === 'free-size' && (
                    <p className="mt-6 text-xs text-neutral-600">Free size</p>
                  )}

                  <div className="mt-6 flex gap-1">
                    <div className="flex h-11 shrink-0 items-center border border-stone-200 bg-stone-50">
                      <button
                        aria-label="Decrease quantity"
                        className="flex h-full w-9 items-center justify-center text-neutral-600 hover:text-neutral-950 disabled:text-neutral-300"
                        disabled={quantity <= 1 || !selectedVariant}
                        onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                        type="button"
                      >
                        <Minus size={13} />
                      </button>
                      <span aria-live="polite" className="min-w-7 text-center text-xs">
                        {quantity}
                      </span>
                      <button
                        aria-label="Increase quantity"
                        className="flex h-full w-9 items-center justify-center text-neutral-600 hover:text-neutral-950 disabled:text-neutral-300"
                        disabled={!selectedVariant || quantity >= selectedVariant.stock}
                        onClick={() =>
                          setQuantity((current) =>
                            Math.min(selectedVariant?.stock ?? current, current + 1),
                          )
                        }
                        type="button"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <button
                      className="h-11 flex-1 bg-neutral-950 px-4 text-xs font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300"
                      disabled={!canAddToCart}
                      onClick={() => setCartMessage('Cart checkout is not connected yet.')}
                      type="button"
                    >
                      {!selectedVariant
                        ? 'Select size and color'
                        : selectedVariant.stock < 1
                          ? 'Out of stock'
                          : 'Add to cart'}
                    </button>
                  </div>
                  {cartMessage && (
                    <p className="mt-2 text-xs text-neutral-500" role="status">
                      {cartMessage}
                    </p>
                  )}
                  {selectedVariant && selectedVariant.stock > 0 && (
                    <p className="mt-2 text-xs text-neutral-500">
                      {selectedVariant.stock} available in this variant
                    </p>
                  )}
                </section>

                <section aria-label="Product information" className="space-y-5 pb-8">
                  <DetailRow label="Description">
                    <p className="whitespace-pre-line">{product.description}</p>
                  </DetailRow>
                  {(product.fit || product.fabric || product.construction) && (
                    <DetailRow label="Fit & details">
                      <ul className="space-y-1">
                        {product.fit && <li>{product.fit}</li>}
                        {product.fabric && <li>{product.fabric}</li>}
                        {product.construction && (
                          <li className="capitalize">{product.construction}</li>
                        )}
                        {product.ageRange && <li>Age range: {product.ageRange}</li>}
                      </ul>
                    </DetailRow>
                  )}
                  {(product.modelHeight || product.modelSize) && (
                    <DetailRow label="Model">
                      <p>
                        {product.modelHeight ? `${product.modelHeight} cm` : ''}
                        {product.modelHeight && product.modelSize ? ' · ' : ''}
                        {product.modelSize ? `Wearing size ${product.modelSize}` : ''}
                      </p>
                    </DetailRow>
                  )}
                  {product.careInstructions.length > 0 && (
                    <DetailRow label="Care">
                      <ul className="space-y-1">
                        {product.careInstructions.map((instruction) => (
                          <li key={instruction}>{instruction}</li>
                        ))}
                      </ul>
                    </DetailRow>
                  )}
                  {product.sizeChartImage && (
                    <a
                      className="inline-block text-xs underline underline-offset-4"
                      href={product.sizeChartImage.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      View size chart
                    </a>
                  )}
                </section>
              </div>

              <section aria-label={`${product.name} image gallery`}>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {sortedImages.map((image, index) => (
                    <img
                      alt={`${product.name} view ${index + 1}`}
                      className={`w-full bg-white object-cover ${
                        sortedImages.length >= 3 && index === 2
                          ? 'col-span-2 aspect-[3/2]'
                          : 'aspect-[3/4]'
                      }`}
                      key={`${image.url}-${index}`}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      src={image.url}
                    />
                  ))}
                </div>
              </section>
            </div>
            <YouMayLikeSection slug={slug} />
          </>
        ) : null}
      </main>
      <Footer />
    </div>
  )
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 border-b border-stone-200 pb-4 text-xs leading-5 sm:grid-cols-[92px_minmax(0,1fr)]">
      <h2 className="font-medium text-neutral-600">{label}</h2>
      <div className="text-neutral-700">{children}</div>
    </div>
  )
}
