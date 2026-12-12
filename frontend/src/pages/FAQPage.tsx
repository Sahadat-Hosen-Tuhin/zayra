import { useState } from 'react'
import {
  ChevronDown,
  MessageCircle,
  MessagesSquare,
  Phone,
  Search,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'

interface FAQ {
  id: string
  question: string
  answer: string
}

interface FAQCategory {
  id: string
  title: string
  faqs: FAQ[]
}

const faqCategories: FAQCategory[] = [
  {
    id: 'order-payment',
    title: 'Order & Payment',
    faqs: [
      {
        id: 'place-order',
        question: 'Can I place an order through this website?',
        answer:
          'Online checkout is not connected yet, so this site cannot accept or confirm an order at this time.',
      },
      {
        id: 'payment-methods',
        question: 'Which payment methods do you accept: bKash, Nagad, COD, or card?',
        answer:
          'Accepted payment methods have not been published. Do not send payment through unofficial channels.',
      },
      {
        id: 'change-cancel',
        question: 'Can I change or cancel an order?',
        answer:
          'This website does not currently create orders, and a cancellation process is not published. For an order made elsewhere, check that channel’s official terms.',
      },
      {
        id: 'delivery-in-price',
        question: 'Does the displayed price include delivery?',
        answer:
          'Delivery charges are not shown on this site, so the final total cannot be confirmed here.',
      },
    ],
  },
  {
    id: 'delivery',
    title: 'Delivery',
    faqs: [
      {
        id: 'delivery-time',
        question: 'How long does delivery take?',
        answer:
          'Delivery timelines are not published on the storefront yet.',
      },
      {
        id: 'delivery-areas-charges',
        question: 'Are delivery areas and charges different inside and outside Dhaka?',
        answer:
          'Service areas and Dhaka/outside-Dhaka delivery charges have not been published yet.',
      },
      {
        id: 'tracking',
        question: 'Can I track my order?',
        answer:
          'Order tracking is not available because online checkout is not connected yet.',
      },
    ],
  },
  {
    id: 'size-fit',
    title: 'Size & Fit',
    faqs: [
      {
        id: 'available-sizes',
        question: 'Where can I see which sizes are available?',
        answer:
          'Open a product page to see the sizes and color options listed for that item. Options can differ between products.',
      },
      {
        id: 'size-chart',
        question: 'Does every product have a size chart?',
        answer:
          'A size chart is shown on the product page when one is available for that item.',
      },
      {
        id: 'custom-measurements',
        question: 'Can I order a custom or made-to-measure size?',
        answer:
          'Made-to-measure tailoring has not been confirmed. A custom size label on a product does not mean custom tailoring is available.',
      },
    ],
  },
  {
    id: 'returns-exchanges',
    title: 'Returns & Exchanges',
    faqs: [
      {
        id: 'wrong-size',
        question: 'What can I do if the size does not fit?',
        answer:
          'Return and exchange terms are not published yet. Please do not place or pay for an order until you have confirmed the applicable terms.',
      },
      {
        id: 'return-window',
        question: 'How many days do I have to return or exchange an item?',
        answer:
          'A return or exchange window has not been published on this site.',
      },
      {
        id: 'refund-time',
        question: 'How long does a refund take?',
        answer:
          'Refund eligibility and timing have not been confirmed for publication yet.',
      },
    ],
  },
  {
    id: 'product-care',
    title: 'Product & Care',
    faqs: [
      {
        id: 'fabric-fit-care',
        question: 'Where can I find fabric, fit, and care details?',
        answer:
          'Check the product page. Fabric, fit, and care notes appear there when they have been provided for that item.',
      },
      {
        id: 'photo-color',
        question: 'Will the color look exactly like it does in the photos?',
        answer:
          'Photos are intended to show the product, but screens and lighting can affect how colors appear. Check the product description for any item-specific notes.',
      },
      {
        id: 'washing',
        question: 'How should I wash my item?',
        answer:
          'Follow the care instructions on the product page when they are listed. If none are shown, a specific washing method has not been provided.',
      },
    ],
  },
]

const popularFAQIds = [
  'place-order',
  'payment-methods',
  'delivery-time',
  'wrong-size',
]

const allFAQs = faqCategories.flatMap((category) =>
  category.faqs.map((faq) => ({ ...faq, categoryTitle: category.title })),
)

interface FAQAccordionItemProps {
  faq: FAQ
  instanceId: string
  isOpen: boolean
  onToggle: () => void
}

function FAQAccordionItem({
  faq,
  instanceId,
  isOpen,
  onToggle,
}: FAQAccordionItemProps) {
  const triggerId = `${instanceId}-trigger`
  const panelId = `${instanceId}-panel`

  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <h3>
        <button
          aria-controls={panelId}
          aria-expanded={isOpen}
          className="flex min-h-14 w-full items-center justify-between gap-5 px-4 py-4 text-left text-sm font-medium text-neutral-950 transition hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-neutral-950 sm:px-5 sm:text-base"
          id={triggerId}
          onClick={onToggle}
          type="button"
        >
          <span>{faq.question}</span>
          <ChevronDown
            aria-hidden="true"
            className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none${isOpen ? ' rotate-180' : ''}`}
            size={18}
          />
        </button>
      </h3>
      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none${isOpen ? ' grid-rows-[1fr]' : ' grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div
            aria-hidden={!isOpen}
            aria-labelledby={triggerId}
            className="px-4 pb-5 text-sm leading-6 text-neutral-600 sm:px-5"
            id={panelId}
            role="region"
          >
            {faq.answer}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function FAQPage() {
  const [search, setSearch] = useState('')
  const [openFAQId, setOpenFAQId] = useState<string | null>(null)
  const normalizedSearch = search.trim().toLowerCase()
  const matchingFAQs = normalizedSearch
    ? allFAQs.filter((faq) =>
        `${faq.question} ${faq.answer} ${faq.categoryTitle}`
          .toLowerCase()
          .includes(normalizedSearch),
      )
    : null
  const visibleCategories = normalizedSearch
    ? faqCategories.filter((category) =>
        matchingFAQs?.some((faq) => faq.categoryTitle === category.title),
      )
    : faqCategories
  const popularFAQs = faqCategories
    .flatMap((category) =>
      category.faqs.map((faq) => ({ ...faq, categoryTitle: category.title })),
    )
    .filter((faq) => popularFAQIds.includes(faq.id))

  function toggleFAQ(instanceId: string) {
    setOpenFAQId((current) => (current === instanceId ? null : instanceId))
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Find answers about Zayra orders, delivery, sizes, returns, product details, and care."
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: allFAQs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }}
        title="FAQ | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Help & information
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base">
            Find quick answers about products and shopping. If a store policy
            has not been confirmed, we say so clearly.
          </p>
        </header>

        <div className="mx-auto mt-8 max-w-2xl">
          <label className="sr-only" htmlFor="faq-search">
            Search frequently asked questions
          </label>
          <div className="flex h-12 items-center gap-3 rounded-full border border-stone-200 bg-white px-4 shadow-sm focus-within:border-neutral-500">
            <Search aria-hidden="true" className="text-neutral-500" size={18} />
            <input
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-400"
              id="faq-search"
              onChange={(event) => {
                setSearch(event.target.value)
                setOpenFAQId(null)
              }}
              placeholder="Search a question or topic"
              type="search"
              value={search}
            />
            {search && (
              <button
                aria-label="Clear search"
                className="grid h-8 w-8 place-items-center rounded-full text-neutral-500 transition hover:bg-stone-100 hover:text-neutral-950"
                onClick={() => {
                  setSearch('')
                  setOpenFAQId(null)
                }}
                type="button"
              >
                <X aria-hidden="true" size={16} />
              </button>
            )}
          </div>
        </div>

        <nav
          aria-label="FAQ categories"
          className="mx-auto mt-6 flex max-w-5xl gap-2 overflow-x-auto pb-2"
        >
          {visibleCategories.map((category) => (
            <a
              className="shrink-0 rounded-full border border-stone-200 bg-white px-4 py-2.5 text-xs font-medium text-neutral-700 transition hover:border-neutral-950 hover:text-neutral-950 sm:text-sm"
              href={`#faq-${category.id}`}
              key={category.id}
            >
              {category.title}
            </a>
          ))}
        </nav>

        {!normalizedSearch && (
          <section
            aria-labelledby="popular-faq-title"
            className="mx-auto mt-10 max-w-5xl"
          >
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Start here
              </p>
              <h2
                className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                id="popular-faq-title"
              >
                Top questions
              </h2>
            </div>
            <div className="space-y-3">
              {popularFAQs.map((faq) => {
                const instanceId = `popular-${faq.id}`
                return (
                  <FAQAccordionItem
                    faq={faq}
                    instanceId={instanceId}
                    isOpen={openFAQId === instanceId}
                    key={faq.id}
                    onToggle={() => toggleFAQ(instanceId)}
                  />
                )
              })}
            </div>
          </section>
        )}

        <div className="mx-auto mt-12 max-w-5xl">
          {normalizedSearch && (
            <p className="mb-5 text-sm text-neutral-600" role="status">
              {matchingFAQs?.length
                ? `${matchingFAQs.length} answer${matchingFAQs.length === 1 ? '' : 's'} found`
                : 'No matching answers found.'}
            </p>
          )}

          {faqCategories.map((category) => {
            const categoryFAQs = normalizedSearch
              ? (matchingFAQs ?? []).filter(
                  (faq) => faq.categoryTitle === category.title,
                )
              : category.faqs.filter(
                  (faq) => !popularFAQIds.includes(faq.id),
                )

            if (categoryFAQs.length === 0) return null

            return (
              <section
                aria-labelledby={`faq-${category.id}-title`}
                className="mb-10 scroll-mt-8"
                id={`faq-${category.id}`}
                key={category.id}
              >
                <h2
                  className="mb-4 text-xl font-semibold tracking-tight sm:text-2xl"
                  id={`faq-${category.id}-title`}
                >
                  {category.title}
                </h2>
                <div className="space-y-3">
                  {categoryFAQs.map((faq) => {
                    const instanceId = `category-${faq.id}`
                    return (
                      <FAQAccordionItem
                        faq={faq}
                        instanceId={instanceId}
                        isOpen={openFAQId === instanceId}
                        key={faq.id}
                        onToggle={() => toggleFAQ(instanceId)}
                      />
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>

        <section
          aria-labelledby="faq-contact-title"
          className="mx-auto mt-16 max-w-5xl rounded-[28px] bg-neutral-950 p-6 text-white sm:p-9"
        >
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Still need help?
              </p>
              <h2
                className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                id="faq-contact-title"
              >
                Need help with something else?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
                Send us a message through the contact form. Official WhatsApp,
                Messenger, and phone details are not configured yet.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 md:grid-cols-1">
              {[
                { label: 'WhatsApp', icon: MessageCircle },
                { label: 'Messenger', icon: MessagesSquare },
                { label: 'Phone', icon: Phone },
              ].map((channel) => {
                const Icon = channel.icon
                return (
                  <span
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-xs text-white/70"
                    key={channel.label}
                  >
                    <Icon aria-hidden="true" size={15} />
                    {channel.label}
                    <span className="text-white/45">Not connected</span>
                  </span>
                )
              })}
            </div>
          </div>
          <Link
            className="mt-7 inline-flex h-10 items-center rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            to="/contact"
          >
            Contact us
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}
