import { ArrowRight, BadgeCheck, Heart, Shirt } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'
import companyImage from '../assets/fashion_jackets_showcase_1200x750.webp'

const companyPillars = [
  {
    icon: Shirt,
    title: 'A focused edit',
    description:
      'The storefront features shirts, coordinated sets, and seasonal layers.',
  },
  {
    icon: BadgeCheck,
    title: 'Useful product details',
    description:
      'Available options and item information are shown on product pages when provided.',
  },
  {
    icon: Heart,
    title: 'Clear expectations',
    description:
      'Unconfirmed shopping policies are identified rather than presented as promises.',
  },
]

export default function CompanyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Company information about Zayra, its clothing focus, and current storefront status."
        title="Company | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <section
          aria-labelledby="company-title"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
        >
          <div className="flex min-h-[380px] flex-col items-start justify-center rounded-[28px] bg-white p-7 sm:min-h-[450px] sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Company
            </p>
            <h1
              className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
              id="company-title"
            >
              A focused clothing storefront.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-6 text-neutral-600 sm:text-base sm:leading-7">
              Zayra brings together shirts, coordinated sets, and seasonal
              layers. Product options and item notes are shared on each listing
              when that information is available.
            </p>
            <Link
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              to="/about-us"
            >
              Read about Zayra <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="min-h-[300px] overflow-hidden rounded-[28px] bg-stone-200 sm:min-h-[400px] md:min-h-[450px]">
            <img
              alt="Clothing arranged in a neutral-toned fashion collection"
              className="h-full min-h-[300px] w-full object-cover sm:min-h-[400px] md:min-h-[450px]"
              fetchPriority="high"
              src={companyImage}
            />
          </div>
        </section>

        <section
          aria-labelledby="company-pillars-title"
          className="mx-auto mt-14 max-w-6xl"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              How the storefront is presented
            </p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              id="company-pillars-title"
            >
              Keep it considered. Keep it clear.
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {companyPillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <article
                  className="rounded-[24px] border border-stone-200 bg-white p-6"
                  key={pillar.title}
                >
                  <Icon
                    aria-hidden="true"
                    className="text-neutral-700"
                    size={21}
                  />
                  <h3 className="mt-4 text-base font-semibold">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    {pillar.description}
                  </p>
                </article>
              )
            })}
          </div>
        </section>

        <section
          aria-labelledby="company-details-title"
          className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-[1fr_0.8fr]"
        >
          <div className="rounded-[24px] bg-stone-200/70 p-6 sm:p-8">
            <h2
              className="text-xl font-semibold tracking-tight"
              id="company-details-title"
            >
              Company details
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Legal entity name, founding date, registered address, and
              headquarters have not been published on the storefront.
            </p>
          </div>
          <div className="rounded-[24px] bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Store status
            </p>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Online checkout is not connected yet. Payment, delivery, and
              return details are not published; check the FAQ for the latest
              confirmed information.
            </p>
            <Link
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
              to="/faq"
            >
              View FAQs <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
