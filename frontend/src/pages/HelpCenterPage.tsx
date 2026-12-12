import { useState } from 'react'
import {
  ArrowRight,
  CreditCard,
  MessageCircle,
  RotateCcw,
  Search,
  Shirt,
  Truck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'

const helpTopics = [
  {
    title: 'Orders & payment',
    description:
      'Online checkout is not connected yet, and accepted payment methods are not published.',
    keywords: 'order checkout bKash Nagad COD card cancel',
    icon: CreditCard,
  },
  {
    title: 'Delivery',
    description:
      'Find the current information about delivery areas, charges, timelines, and tracking.',
    keywords: 'shipping delivery Dhaka charge track parcel',
    icon: Truck,
  },
  {
    title: 'Size & fit',
    description:
      'See where product sizes and size charts are shown, and what custom sizing means.',
    keywords: 'size fit chart measurement custom',
    icon: Shirt,
  },
  {
    title: 'Returns & exchanges',
    description:
      'Review what is currently known about returns, exchanges, and refunds.',
    keywords: 'return exchange refund wrong size',
    icon: RotateCcw,
  },
  {
    title: 'Product details & care',
    description:
      'Learn where to find fabric, fit, color, and care notes for an item.',
    keywords: 'product fabric wash care color photo',
    icon: Shirt,
  },
  {
    title: 'Contact support',
    description:
      'Send a question through the contact form. Email delivery needs backend SMTP setup.',
    keywords: 'help contact support message team',
    icon: MessageCircle,
    to: '/contact',
  },
]

export default function HelpCenterPage() {
  const [search, setSearch] = useState('')
  const normalizedSearch = search.trim().toLowerCase()
  const visibleTopics = helpTopics.filter((topic) =>
    `${topic.title} ${topic.description} ${topic.keywords}`
      .toLowerCase()
      .includes(normalizedSearch),
  )

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Find help with Zayra products, sizing, delivery, returns, and contacting support."
        title="Help Center | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <header className="rounded-[28px] bg-white px-6 py-10 sm:px-10 sm:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Zayra Help Center
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Find the help you need.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base">
              Browse answers by topic or search for a question. We clearly mark
              store policies that have not been published yet.
            </p>
            <label className="sr-only" htmlFor="help-search">
              Search help topics
            </label>
            <div className="mx-auto mt-7 flex h-12 max-w-xl items-center gap-3 rounded-full border border-stone-200 bg-stone-50 px-4 focus-within:border-neutral-700">
              <Search
                aria-hidden="true"
                className="shrink-0 text-neutral-500"
                size={18}
              />
              <input
                className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-400"
                id="help-search"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search orders, sizes, delivery..."
                type="search"
                value={search}
              />
            </div>
          </div>
        </header>

        <section
          aria-labelledby="help-topics-title"
          className="mx-auto mt-12 max-w-6xl"
        >
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Browse by topic
              </p>
              <h2
                className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                id="help-topics-title"
              >
                What can we help with?
              </h2>
            </div>
            {normalizedSearch && (
              <p className="text-sm text-neutral-500" role="status">
                {visibleTopics.length} topic
                {visibleTopics.length === 1 ? '' : 's'} found
              </p>
            )}
          </div>

          {visibleTopics.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleTopics.map((topic) => {
                const Icon = topic.icon
                const destination =
                  'to' in topic && topic.to ? topic.to : '/faq'
                return (
                  <Link
                    className="group flex min-h-52 flex-col rounded-[24px] border border-stone-200 bg-white p-5 transition hover:-translate-y-1 hover:border-stone-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 sm:p-6"
                    key={topic.title}
                    to={destination}
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-stone-100 text-neutral-800">
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">
                      {topic.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-neutral-600">
                      {topic.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                      {destination === '/contact' ? 'Contact us' : 'Browse FAQs'}
                      <ArrowRight
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                        size={16}
                      />
                    </span>
                  </Link>
                )
              })}
            </div>
          ) : (
            <p
              className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-neutral-600"
              role="status"
            >
              No matching topics. Try another search or browse all{' '}
              <Link className="font-medium text-neutral-950 underline" to="/faq">
                FAQs
              </Link>
              .
            </p>
          )}
        </section>

        <section className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-[24px] bg-stone-200/70 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Need a quick answer?
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              Visit the FAQ
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              Search customer questions about products, shopping, and store
              policies.
            </p>
            <Link
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium transition hover:bg-neutral-100"
              to="/faq"
            >
              Browse all questions <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="rounded-[24px] bg-neutral-950 p-6 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Still looking?
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              Send us a message
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Use the contact form for a product or store question. Replies
              depend on the email service being configured.
            </p>
            <Link
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
              to="/contact"
            >
              Contact support <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
