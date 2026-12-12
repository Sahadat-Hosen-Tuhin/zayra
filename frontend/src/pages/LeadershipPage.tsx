import { ArrowRight, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'

export default function LeadershipPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Leadership information for Zayra. Public leadership profiles have not been published yet."
        title="Leadership | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <header className="rounded-[28px] bg-white px-6 py-10 sm:px-10 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Leadership
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            The people behind Zayra.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base">
            We want leadership information to be accurate and verified. Names,
            roles, biographies, and portraits have not been published yet.
          </p>
        </header>

        <section
          aria-labelledby="leadership-status-title"
          className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-[0.85fr_1.15fr]"
        >
          <div className="flex min-h-64 flex-col justify-between rounded-[24px] bg-neutral-950 p-6 text-white sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10">
              <UsersRound aria-hidden="true" size={22} />
            </span>
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Public roster
              </p>
              <h2
                className="mt-2 text-2xl font-semibold tracking-tight"
                id="leadership-status-title"
              >
                Not published
              </h2>
            </div>
          </div>
          <div className="rounded-[24px] border border-stone-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight">
              Why there are no profiles here
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              The storefront does not contain verified public leadership
              details. We are not using administrator account information as a
              substitute for a public profile.
            </p>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              For current information about the brand and its clothing focus,
              visit the Company page.
            </p>
            <Link
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-300 px-5 text-sm font-medium transition hover:bg-stone-50"
              to="/company"
            >
              Company information <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>

        <section className="mx-auto mt-5 flex max-w-6xl flex-col gap-5 rounded-[24px] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-lg font-semibold">Have a company question?</h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              The contact page is available for general questions. Team
              response hours and direct contacts are not listed yet.
            </p>
          </div>
          <Link
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-700"
            to="/contact"
          >
            Contact Zayra <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}
