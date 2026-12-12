import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import desktopBanner from '../assets/mens_plaid_collection_banner_1920x760.webp'
import mobileBanner from '../assets/mobile_plaid_duo_banner_900x1100.webp'
import CollectionBannerShimmerUI from './collection-banner-shimmer-ui'
import './collection-banner.css'

export default function CollectionBanner() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isBannerLoaded, setIsBannerLoaded] = useState(false)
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

  const isAnimationReady = hasEnteredViewport && isBannerLoaded

  return (
    <section
      aria-busy={!isBannerLoaded}
      aria-label="Men's plaid collection"
      className={`mx-auto mt-8 w-full max-w-[1600px] px-4 pb-16 sm:px-6 md:px-9${isAnimationReady ? ' collection-banner--ready' : ''}`}
      ref={sectionRef}
    >
      <div className="collection-banner__frame relative aspect-[900/1100] overflow-hidden rounded-2xl bg-white sm:aspect-[1920/760] sm:rounded-3xl">
        {!isBannerLoaded && <CollectionBannerShimmerUI />}
        <picture className="block h-full w-full">
          <source media="(max-width: 639px)" srcSet={mobileBanner} />
          <img
            alt="Models wearing men's plaid shirts"
            aria-hidden={!isBannerLoaded}
            className="collection-banner__image block h-full w-full object-cover"
            decoding="async"
            loading="lazy"
            onError={() => setIsBannerLoaded(true)}
            onLoad={() => setIsBannerLoaded(true)}
            src={desktopBanner}
          />
        </picture>
        <div
          aria-hidden={!isBannerLoaded}
          className="collection-banner__content absolute inset-0 flex items-center justify-center"
        >
          <div className="max-w-[72%] rounded-xl bg-white/90 px-3 py-2 text-center sm:max-w-none sm:bg-transparent sm:px-0 sm:py-0">
            <h2 className="text-xl font-medium tracking-tight text-neutral-950 sm:text-3xl lg:text-4xl">
              Get 50% Off
            </h2>
            <p className="mt-1 text-[10px] leading-snug text-neutral-800 sm:mt-2 sm:text-xs">
              For all new product purchases
              <br />
              Min. purchase $450.00
            </p>
            <a
              className="mx-auto mt-3 inline-flex h-8 items-center gap-2 rounded-full bg-neutral-950 px-4 text-[10px] font-medium text-white transition hover:bg-neutral-700 sm:mt-5 sm:h-10 sm:px-5 sm:text-xs"
              href="#product-section-title"
            >
              Shop Now
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
