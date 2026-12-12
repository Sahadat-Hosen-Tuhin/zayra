import {
  ArrowRight,
  MessageCircle,
  RotateCcw,
  Shirt,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'

const supportTopics = [
  {
    title: 'Product and size questions',
    description:
      'Product pages show the available options and item details when provided.',
    icon: Shirt,
  },
  {
    title: 'Order questions',
    description:
      'Online checkout is not connected, so this site cannot create or look up a store order.',
    icon: MessageCircle,
  },
  {
    title: 'Returns and policies',
    description:
      'Current answers and unpublished policy details are listed in the FAQ.',
    icon: RotateCcw,
  },
]

export default function SupportTeamPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Learn how to contact Zayra support and what assistance is available through the storefront."
        title="Support Team | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <section
          aria-labelledby="support-title"
          className="grid grid-cols-1 gap-5 md:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="flex min-h-[360px] flex-col items-start justify-center rounded-[28px] bg-white p-7 sm:min-h-[420px] sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Zayra support
            </p>
            <h1
              className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
              id="support-title"
            >
              Clear answers, without guesswork.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-6 text-neutral-600 sm:text-base sm:leading-7">
              We want support information to be as clear as product
              information. Team profiles, direct phone or chat links, and
              response hours have not been published yet.
            </p>
            <Link
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              to="/contact"
            >
              Go to contact form <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>

          <aside className="flex min-h-[280px] flex-col justify-between rounded-[28px] bg-neutral-950 p-7 text-white sm:p-9">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10">
              <UsersRound aria-hidden="true" size={22} />
            </span>
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                About the team
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                No invented names or promises.
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Individual team members and support schedules are not listed
                until verified details are available.
              </p>
            </div>
          </aside>
        </section>

        <section
          aria-labelledby="support-help-title"
          className="mx-auto mt-14 max-w-6xl"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              What we can help with
            </p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              id="support-help-title"
            >
              Start with the right information.
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {supportTopics.map((topic) => {
              const Icon = topic.icon
              return (
                <article
                  className="rounded-[24px] border border-stone-200 bg-white p-6"
                  key={topic.title}
                >
                  <Icon
                    aria-hidden="true"
                    className="text-neutral-700"
                    size={21}
                  />
                  <h3 className="mt-4 text-base font-semibold">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    {topic.description}
                  </p>
                </article>
              )
            })}
          </div>
        </section>

        <section
          aria-labelledby="support-next-title"
          className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2"
        >
          <div className="rounded-[24px] border border-stone-200 bg-white p-6 sm:p-8">
            <h2
              className="text-xl font-semibold tracking-tight"
              id="support-next-title"
            >
              Contact details
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              The contact form is the only support path currently shown on the
              site. It can deliver a message only when backend email delivery
              is configured; no reply-time commitment is published.
            </p>
            <Link
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-300 px-5 text-sm font-medium transition hover:bg-stone-50"
              to="/contact"
            >
              Open contact page <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="rounded-[24px] bg-stone-200/70 p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight">
              Check the FAQ first
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Answers about sizes, delivery, returns, and product care are
              grouped by topic.
            </p>
            <Link
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium transition hover:bg-neutral-100"
              to="/faq"
            >
              Visit FAQ <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
