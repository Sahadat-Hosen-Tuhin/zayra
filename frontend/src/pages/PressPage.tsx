import { ArrowRight, BadgeCheck, MessageCircle, Shirt } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'

const verifiedFacts = [
  { label: 'Brand name', value: 'Zayra', icon: BadgeCheck },
  {
    label: 'Product focus',
    value: 'Shirts, coordinated sets, and seasonal layers',
    icon: Shirt,
  },
  {
    label: 'Online checkout',
    value: 'Not connected yet',
    icon: MessageCircle,
  },
]

export default function PressPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Verified company information and media inquiry details for Zayra."
        title="Press & Media | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <header className="rounded-[28px] bg-white px-6 py-10 sm:px-10 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Press & media
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Information for press enquiries.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base">
            We are preparing verified brand information for media use. A press
            kit, spokesperson details, and dedicated press contact have not
            been published yet.
          </p>
        </header>

        <section
          aria-labelledby="press-facts-title"
          className="mx-auto mt-10 max-w-6xl"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Confirmed information
            </p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              id="press-facts-title"
            >
              What we can share today.
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {verifiedFacts.map((fact) => {
              const Icon = fact.icon
              return (
                <article
                  className="rounded-[24px] border border-stone-200 bg-white p-6"
                  key={fact.label}
                >
                  <Icon
                    aria-hidden="true"
                    className="text-neutral-700"
                    size={20}
                  />
                  <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-base font-semibold">{fact.value}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[24px] bg-stone-200/70 p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight">
              Media resources
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Approved logos, brand guidelines, downloadable product
              photography, and official company facts are not assembled into a
              press kit yet. Please do not treat storefront imagery as an
              approved media pack.
            </p>
          </div>
          <div className="rounded-[24px] bg-neutral-950 p-6 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Press enquiry
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              Get in touch
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Use the contact form and select “Other” for a media question.
              Message delivery depends on the backend email service being
              configured.
            </p>
            <Link
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
              to="/contact"
            >
              Contact Zayra <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
