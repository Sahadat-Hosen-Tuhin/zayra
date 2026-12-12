import { useEffect, useRef, useState } from 'react'
import {
  BadgeCheck,
  CreditCard,
  Heart,
  RotateCcw,
  ShoppingBag,
  Shirt,
  Truck,
  UsersRound,
} from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'
import categoryImage from '../assets/categories/shirt-collection.webp'
import setImage from '../assets/categories/set-collection.webp'
import winterImage from '../assets/series/winter-collections.webp'
import heroImage from '../assets/fashion_jackets_showcase_1200x750.webp'
import processImage from '../assets/cream_jacket_full_bleed_1200x750.webp'
import { getSiteUrl } from '../lib/seo'

const productCategories = [
  {
    title: 'Shirts & overshirts',
    description: 'Everyday pieces with a clean, easy-to-style feel.',
    image: categoryImage,
    imageAlt: 'Olive shirt displayed as part of the Zayra collection',
  },
  {
    title: 'Coordinated sets',
    description: 'Matching pieces for a considered look with less guesswork.',
    image: setImage,
    imageAlt: 'Coordinated shirt and trouser outfit',
  },
  {
    title: 'Seasonal layers',
    description: 'Jackets and layers featured as the collection grows.',
    image: winterImage,
    imageAlt: 'Model wearing a dark winter jacket',
  },
]

const brandValues = [
  {
    icon: Shirt,
    title: 'Wearable style',
    description:
      'A focused edit of shirts, coordinated outfits, and seasonal layers.',
  },
  {
    icon: BadgeCheck,
    title: 'Clear product details',
    description:
      'Available sizes, colors, and item notes are shown on each product page.',
  },
  {
    icon: Heart,
    title: 'Honest expectations',
    description:
      'We share what is confirmed and avoid promises that are not backed by details.',
  },
]

const trustDetails = [
  {
    icon: Truck,
    title: 'Delivery',
    description:
      'Delivery areas and estimated timelines are not published on this site yet.',
  },
  {
    icon: RotateCcw,
    title: 'Returns & exchanges',
    description:
      'Return and exchange terms have not been confirmed for publication yet.',
  },
  {
    icon: CreditCard,
    title: 'Payment',
    description:
      'Payment methods are not published and checkout is not connected yet. Do not send payment through unofficial channels.',
  },
]

export default function AboutUsPage() {
  const mainRef = useRef<HTMLElement>(null)
  const supportsIntersectionObserver =
    typeof IntersectionObserver !== 'undefined'
  const [visibleSections, setVisibleSections] = useState<Set<string>>(
    () => new Set(),
  )

  useEffect(() => {
    const main = mainRef.current
    if (!main || !supportsIntersectionObserver) return

    const sections = main.querySelectorAll<HTMLElement>('[data-about-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const sectionId = (entry.target as HTMLElement).dataset.aboutReveal
          if (sectionId) {
            setVisibleSections((current) => new Set(current).add(sectionId))
          }
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.05 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [supportsIntersectionObserver])

  function revealClass(
    sectionId: string,
    direction: 'up' | 'top' | 'right' = 'up',
  ): string {
    const hiddenTransform =
      direction === 'top'
        ? '-translate-y-6'
        : direction === 'right'
          ? 'translate-x-8'
          : 'translate-y-6'

    return `transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
      !supportsIntersectionObserver || visibleSections.has(sectionId)
        ? 'translate-x-0 translate-y-0 opacity-100'
        : `${hiddenTransform} opacity-0 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100`
    }`
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Learn about Zayra's modern clothing collections, product details, and shopping information."
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Zayra',
          url: `${getSiteUrl()}/about-us`,
        }}
        title="About Zayra | Modern Clothing"
      />
      <Header />
      <main className="flex-1 pb-16" ref={mainRef}>
        <section
          aria-labelledby="about-title"
          className="mx-auto mt-8 grid w-full max-w-[1600px] grid-cols-1 gap-4 px-4 sm:px-6 md:grid-cols-2 md:gap-5 md:px-9"
        >
          <div
            className={`flex min-h-[420px] flex-col items-start justify-center rounded-[28px] bg-white p-7 sm:min-h-[500px] sm:p-10 lg:p-14 ${revealClass('hero-content', 'top')}`}
            data-about-reveal="hero-content"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              About Zayra
            </p>
            <h1
              className="mt-4 max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
              id="about-title"
            >
              Everyday style, considered.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-neutral-600 sm:text-base sm:leading-7">
              Zayra is a clothing storefront focused on shirts, coordinated
              sets, and seasonal layers. Our aim is to make it easier to find
              pieces you feel good wearing, with useful details close to every
              product.
            </p>
            <a
              className="mt-8 inline-flex h-11 items-center gap-3 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              href="/#product-section-title"
            >
              Explore the collection
              <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-5 text-xs text-neutral-500">
              Shirts <span className="mx-2">·</span> Sets{' '}
              <span className="mx-2">·</span> Seasonal layers
            </p>
          </div>
          <div
            className={`min-h-[320px] overflow-hidden rounded-[28px] bg-neutral-200 ${revealClass('hero-image', 'right')} sm:min-h-[440px] md:min-h-[500px]`}
            data-about-reveal="hero-image"
          >
            <img
              alt="Neutral-toned jackets arranged on a clothing rail"
              className="h-full min-h-[320px] w-full object-cover sm:min-h-[440px] md:min-h-[500px]"
              fetchPriority="high"
              src={heroImage}
            />
          </div>
        </section>

        <section
          aria-labelledby="story-title"
          className={`mx-auto mt-20 grid w-full max-w-[1360px] grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-16 md:px-9 ${revealClass('story')}`}
          data-about-reveal="story"
        >
          <div
            className={revealClass('story-heading')}
            data-about-reveal="story-heading"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              The idea behind Zayra
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              id="story-title"
            >
              Getting dressed should feel simple.
            </h2>
          </div>
          <div
            className={`space-y-4 text-sm leading-7 text-neutral-600 sm:text-base ${revealClass('story-copy')}`}
            data-about-reveal="story-copy"
          >
            <p>
              At Zayra, the idea is straightforward: bring together modern,
              easy-to-wear clothing and make the choice feel clearer. The
              collection centers on shirts, coordinated outfits, and layers
              that can work across everyday plans.
            </p>
            <p>
              We keep the information practical. Product pages show the
              available options and, when provided for an item, its fabric,
              fit, construction, and care details. We keep those notes specific
              to the item rather than making one promise for every piece.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="collections-title"
          className={`mx-auto mt-20 w-full max-w-[1600px] px-4 sm:px-6 md:px-9 ${revealClass('collections')}`}
          data-about-reveal="collections"
        >
          <header
            className={`mb-8 max-w-2xl ${revealClass('collections-heading')}`}
            data-about-reveal="collections-heading"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              What you will find
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              id="collections-title"
            >
              A focused edit for your wardrobe.
            </h2>
          </header>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {productCategories.map((category, index) => (
              <article
                className={`overflow-hidden rounded-[24px] bg-white ${revealClass(`collection-card-${index}`)}`}
                data-about-reveal={`collection-card-${index}`}
                key={category.title}
              >
                <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                  <img
                    alt={category.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    src={category.image}
                  />
                </div>
                <div className="px-5 py-5 sm:px-6">
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    {category.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="values-title"
          className={`mx-auto mt-20 w-full max-w-[1600px] px-4 sm:px-6 md:px-9 ${revealClass('values')}`}
          data-about-reveal="values"
        >
          <header
            className={`mb-8 text-center ${revealClass('values-heading')}`}
            data-about-reveal="values-heading"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              What guides us
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              id="values-title"
            >
              A few things we believe in.
            </h2>
          </header>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {brandValues.map((value, index) => {
              const Icon = value.icon
              return (
                <article
                  className={`rounded-[24px] bg-white p-6 sm:p-8 ${revealClass(`value-card-${index}`)}`}
                  data-about-reveal={`value-card-${index}`}
                  key={value.title}
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-neutral-100">
                    <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    {value.description}
                  </p>
                </article>
              )
            })}
          </div>
        </section>

        <section
          aria-labelledby="details-title"
          className={`mx-auto mt-20 grid w-full max-w-[1600px] grid-cols-1 gap-5 px-4 sm:px-6 md:grid-cols-2 md:px-9 ${revealClass('process')}`}
          data-about-reveal="process"
        >
          <div
            className={`overflow-hidden rounded-[28px] bg-neutral-200 ${revealClass('process-image')}`}
            data-about-reveal="process-image"
          >
            <img
              alt="Close view of a textured cream jacket"
              className="h-full min-h-[300px] w-full object-cover sm:min-h-[420px]"
              loading="lazy"
              src={processImage}
            />
          </div>
          <div
            className={`flex flex-col justify-center rounded-[28px] bg-white p-7 sm:p-10 lg:p-12 ${revealClass('process-content')}`}
            data-about-reveal="process-content"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Before you choose
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              id="details-title"
            >
              Know what is listed for each piece.
            </h2>
            <p className="mt-4 text-sm leading-7 text-neutral-600">
              Every product is different. Check its page for the current price,
              available sizes and colors, and any fabric, fit, or care notes
              provided for that item.
            </p>
            <ol className="mt-7 space-y-4">
              {[
                ['01', 'Explore the item', 'Review the photos and description.'],
                ['02', 'Check its options', 'Confirm the size and color available.'],
                ['03', 'Review the details', 'Read any fit, fabric, or care notes.'],
              ].map(([number, title, description]) => (
                <li
                  className={`flex gap-4 ${revealClass(`process-step-${number}`)}`}
                  data-about-reveal={`process-step-${number}`}
                  key={number}
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-neutral-100 text-xs font-semibold">
                    {number}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-neutral-600">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="team-title"
          className={`mx-auto mt-20 w-full max-w-[1200px] px-4 sm:px-6 md:px-9 ${revealClass('team')}`}
          data-about-reveal="team"
        >
          <div className="rounded-[28px] border border-stone-200 bg-[#eeeae5] p-7 sm:p-10 md:flex md:items-center md:gap-10">
            <span
              className={`mb-5 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white md:mb-0 ${revealClass('team-icon')}`}
              data-about-reveal="team-icon"
            >
              <UsersRound aria-hidden="true" size={24} strokeWidth={1.6} />
            </span>
            <div
              className={revealClass('team-copy')}
              data-about-reveal="team-copy"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                The people behind the brand
              </p>
              <h2
                className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                id="team-title"
              >
                Real introductions matter.
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-600">
                Founder and team profiles, as well as behind-the-scenes
                production details, have not been provided for this site yet.
                We will use real names and photos once they are confirmed,
                rather than inventing bios or using stock portraits.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="trust-title"
          className={`mx-auto mt-20 w-full max-w-[1600px] px-4 sm:px-6 md:px-9 ${revealClass('trust')}`}
          data-about-reveal="trust"
        >
          <header
            className={`mb-8 max-w-2xl ${revealClass('trust-heading')}`}
            data-about-reveal="trust-heading"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Important shopping information
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              id="trust-title"
            >
              Clear details build trust.
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Some store policies are not published yet. Please confirm these
              details before placing an order or making a payment.
            </p>
          </header>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {trustDetails.map((detail, index) => {
              const Icon = detail.icon
              return (
                <article
                  className={`rounded-[24px] bg-white p-6 ${revealClass(`trust-card-${index}`)}`}
                  data-about-reveal={`trust-card-${index}`}
                  key={detail.title}
                >
                  <Icon
                    aria-hidden="true"
                    className="text-neutral-700"
                    size={21}
                    strokeWidth={1.7}
                  />
                  <h3 className="mt-4 text-base font-semibold">
                    {detail.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    {detail.description}
                  </p>
                </article>
              )
            })}
          </div>
        </section>

        <section
          aria-labelledby="contact-title"
          className={`mx-auto mt-8 w-full max-w-[1600px] px-4 sm:px-6 md:px-9 ${revealClass('contact')}`}
          data-about-reveal="contact"
        >
          <div className="rounded-[24px] border border-stone-200 px-6 py-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-8">
            <div
              className={revealClass('contact-copy')}
              data-about-reveal="contact-copy"
            >
              <h2 className="text-lg font-semibold" id="contact-title">
                Contact & social channels
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-neutral-600">
                Official phone, email, address, and social account links have
                not been added to the storefront yet. We will publish verified
                contact details here when they are available.
              </p>
            </div>
            <span
              className={`mt-4 inline-flex shrink-0 items-center gap-2 text-xs font-medium text-neutral-500 sm:mt-0 ${revealClass('contact-status')}`}
              data-about-reveal="contact-status"
            >
              <ShoppingBag aria-hidden="true" size={16} />
              Checkout is not connected yet
            </span>
          </div>
        </section>

        <section
          aria-labelledby="about-cta-title"
          className={`mx-auto mt-16 w-full max-w-[1600px] px-4 sm:px-6 md:px-9 ${revealClass('cta')}`}
          data-about-reveal="cta"
        >
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-neutral-950 px-7 py-9 text-white sm:flex-row sm:items-center sm:px-10 sm:py-12">
            <div
              className={revealClass('cta-copy')}
              data-about-reveal="cta-copy"
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/60">
                Find your next favorite
              </p>
              <h2
                className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                id="about-cta-title"
              >
                Explore the latest collection.
              </h2>
            </div>
            <a
              className={`inline-flex h-11 items-center gap-3 rounded-full bg-white px-6 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${revealClass('cta-link')}`}
              data-about-reveal="cta-link"
              href="/#product-section-title"
            >
              Shop new arrivals
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
      <div
        className={revealClass('footer')}
        data-about-reveal="footer"
      >
        <Footer />
      </div>
    </div>
  )
}
