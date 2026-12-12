import { useState, type FormEvent } from 'react'
import axios from 'axios'
import {
  AtSign,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Phone,
  Send,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'
import { storeApi } from '../lib/store-api'

const contactSubjects = ['Order Issue', 'Size Help', 'Return', 'Other'] as const
type ContactSubject = (typeof contactSubjects)[number]
type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

interface ContactFormValues {
  name: string
  phone: string
  email: string
  subject: ContactSubject
  orderNumber: string
  message: string
  website: string
}

const initialFormValues: ContactFormValues = {
  name: '',
  phone: '',
  email: '',
  subject: 'Order Issue',
  orderNumber: '',
  message: '',
  website: '',
}

const fieldClassName =
  'h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-sm text-neutral-950 outline-none transition-colors duration-200 placeholder:text-neutral-400 focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10'

const quickContactOptions = [
  { label: 'WhatsApp Chat', icon: MessageCircle },
  { label: 'Messenger', icon: MessagesSquare },
  { label: 'Call Now', icon: Phone },
]

const contactDetails = [
  { label: 'Phone number', value: 'Not published yet', icon: Phone },
  { label: 'Email', value: 'Not published yet', icon: Mail },
  { label: 'Shop address', value: 'No address published', icon: MapPin },
  { label: 'Opening hours', value: 'Not published yet', icon: Clock3 },
]

const socialChannels = ['Facebook', 'Instagram', 'TikTok']

function getSubmissionError(error: unknown): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    if (error.response?.data.message) return error.response.data.message
    if (!error.response) {
      return 'We could not reach the contact service. Please try again later.'
    }
  }

  return 'We could not send your message. Please try again later.'
}

export default function ContactPage() {
  const [values, setValues] = useState(initialFormValues)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [feedback, setFeedback] = useState('')
  const [contactMethodError, setContactMethodError] = useState('')

  function updateField<Field extends keyof ContactFormValues>(
    field: Field,
    value: ContactFormValues[Field],
  ) {
    setValues((current) => ({ ...current, [field]: value }))
    if (field === 'email' || field === 'phone') {
      setContactMethodError('')
    }
    if (status !== 'submitting') {
      setStatus('idle')
      setFeedback('')
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFeedback('')
    setStatus('idle')

    if (!values.email.trim() && !values.phone.trim()) {
      setContactMethodError('Add a phone number or email so we can reply.')
      return
    }

    setContactMethodError('')
    setStatus('submitting')

    try {
      const response = await storeApi.post<{ message: string }>(
        '/contact',
        values,
      )
      setStatus('success')
      setFeedback(response.data.message)
      setValues(initialFormValues)
    } catch (error) {
      setStatus('error')
      setFeedback(getSubmissionError(error))
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Contact Zayra with an order question, size query, return enquiry, or other message."
        title="Contact Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Contact Zayra
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            How can we help?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base">
            Send a question about an order, size, or product. We will only show
            contact options and response times once they are confirmed.
          </p>
        </header>

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 items-start gap-5 md:grid-cols-[0.85fr_1.15fr] md:gap-7">
          <aside className="space-y-5">
            <section
              aria-labelledby="quick-contact-title"
              className="rounded-[24px] bg-white p-5 sm:p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Quick contact
              </p>
              <h2
                className="mt-2 text-xl font-semibold tracking-tight"
                id="quick-contact-title"
              >
                Choose how to reach us
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-1">
                {quickContactOptions.map((option) => {
                  const Icon = option.icon
                  return (
                    <div
                      aria-label={`${option.label}: contact details not configured`}
                      className="flex min-h-[68px] items-center gap-3 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3"
                      key={option.label}
                      role="status"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-neutral-700">
                        <Icon aria-hidden="true" size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">
                          {option.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-neutral-500">
                          Not configured yet
                        </span>
                      </span>
                    </div>
                  )
                })}
              </div>
              <p className="mt-4 text-xs leading-5 text-neutral-500">
                Official chat links and a phone number have not been added, so
                these options are not clickable yet.
              </p>
            </section>

            <section
              aria-labelledby="contact-info-title"
              className="rounded-[24px] bg-white p-5 sm:p-7"
            >
              <h2
                className="text-xl font-semibold tracking-tight"
                id="contact-info-title"
              >
                Contact information
              </h2>
              <ul className="mt-5 divide-y divide-stone-100">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon
                  return (
                    <li
                      className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
                      key={detail.label}
                    >
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-stone-100 text-neutral-700">
                        <Icon aria-hidden="true" size={17} />
                      </span>
                      <span>
                        <span className="block text-sm font-medium">
                          {detail.label}
                        </span>
                        <span className="mt-1 block text-sm text-neutral-500">
                          {detail.value}
                        </span>
                      </span>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-5 rounded-2xl bg-stone-50 p-4">
                <p className="text-sm font-medium">Expected response time</p>
                <p className="mt-1 text-sm text-neutral-500">
                  Not confirmed yet
                </p>
              </div>
            </section>
          </aside>

          <section
            aria-labelledby="contact-form-title"
            className="rounded-[24px] bg-white p-5 sm:p-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Send a message
            </p>
            <h2
              className="mt-2 text-xl font-semibold tracking-tight"
              id="contact-form-title"
            >
              We’ll get back to you
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600">
              Add your phone number or email so we have a way to reply.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  className="mb-1.5 block text-sm font-medium"
                  htmlFor="contact-name"
                >
                  Name
                </label>
                <input
                  autoComplete="name"
                  className={fieldClassName}
                  id="contact-name"
                  maxLength={80}
                  onChange={(event) => updateField('name', event.target.value)}
                  required
                  value={values.name}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-1.5 block text-sm font-medium"
                    htmlFor="contact-phone"
                  >
                    Phone <span className="font-normal text-neutral-500"> (optional)</span>
                  </label>
                  <input
                    autoComplete="tel"
                    className={fieldClassName}
                    id="contact-phone"
                    maxLength={30}
                    onChange={(event) => updateField('phone', event.target.value)}
                    type="tel"
                    value={values.phone}
                  />
                </div>
                <div>
                  <label
                    className="mb-1.5 block text-sm font-medium"
                    htmlFor="contact-email"
                  >
                    Email <span className="font-normal text-neutral-500"> (optional)</span>
                  </label>
                  <input
                    autoComplete="email"
                    className={fieldClassName}
                    id="contact-email"
                    maxLength={254}
                    onChange={(event) => updateField('email', event.target.value)}
                    type="email"
                    value={values.email}
                  />
                </div>
              </div>
              {contactMethodError && (
                <p className="-mt-2 text-xs text-red-600" role="alert">
                  {contactMethodError}
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-1.5 block text-sm font-medium"
                    htmlFor="contact-subject"
                  >
                    Subject
                  </label>
                  <select
                    className={fieldClassName}
                    id="contact-subject"
                    onChange={(event) => {
                      const subject = contactSubjects.find(
                        (option) => option === event.target.value,
                      )
                      if (subject) updateField('subject', subject)
                    }}
                    value={values.subject}
                  >
                    {contactSubjects.map((subject) => (
                      <option key={subject}>{subject}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    className="mb-1.5 block text-sm font-medium"
                    htmlFor="contact-order-number"
                  >
                    Order number{' '}
                    <span className="font-normal text-neutral-500">(optional)</span>
                  </label>
                  <input
                    className={fieldClassName}
                    id="contact-order-number"
                    maxLength={60}
                    onChange={(event) =>
                      updateField('orderNumber', event.target.value)
                    }
                    value={values.orderNumber}
                  />
                </div>
              </div>

              <div>
                <label
                  className="mb-1.5 block text-sm font-medium"
                  htmlFor="contact-message"
                >
                  Message
                </label>
                <textarea
                  className="min-h-32 w-full resize-y rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition-colors duration-200 placeholder:text-neutral-400 focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                  id="contact-message"
                  maxLength={2000}
                  minLength={10}
                  onChange={(event) =>
                    updateField('message', event.target.value)
                  }
                  placeholder="Tell us how we can help (10–2,000 characters)"
                  required
                  value={values.message}
                />
              </div>

              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  autoComplete="off"
                  id="contact-website"
                  onChange={(event) => updateField('website', event.target.value)}
                  tabIndex={-1}
                  value={values.website}
                />
              </div>

              {feedback && (
                <p
                  className={`rounded-xl px-4 py-3 text-sm ${
                    status === 'success'
                      ? 'bg-green-50 text-green-800'
                      : 'bg-red-50 text-red-700'
                  }`}
                  role={status === 'success' ? 'status' : 'alert'}
                >
                  {feedback}
                </p>
              )}

              <button
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                disabled={status === 'submitting'}
                type="submit"
              >
                {status === 'submitting' ? (
                  <>
                    <Send aria-hidden="true" className="animate-pulse" size={16} />
                    Sending...
                  </>
                ) : (
                  <>
                    Send message
                    <Send aria-hidden="true" size={16} />
                  </>
                )}
              </button>
              <p className="text-xs leading-5 text-neutral-500">
                Your details will be used to respond to this message. We do not
                store form submissions in the storefront database. Read our{' '}
                <Link
                  className="underline underline-offset-2"
                  to="/privacy-policy"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>

            <div className="mt-7 border-t border-stone-100 pt-5">
              <p className="text-sm text-neutral-600">
                Looking for a quick answer?{' '}
                <Link
                  className="font-medium text-neutral-950 underline underline-offset-4"
                  to="/faq"
                >
                  Visit the FAQ
                </Link>
                .
              </p>
            </div>
          </section>
        </div>

        <section
          aria-labelledby="contact-social-title"
          className="mx-auto mt-10 max-w-6xl rounded-[24px] border border-stone-200 bg-white p-5 sm:p-7"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Stay connected
              </p>
              <h2
                className="mt-2 text-xl font-semibold tracking-tight"
                id="contact-social-title"
              >
                Follow Zayra
              </h2>
            </div>
            <p className="text-sm text-neutral-500">
              Verified social profile links are not available yet.
            </p>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {socialChannels.map((channel) => (
              <div
                className="flex min-h-12 items-center gap-3 rounded-xl bg-stone-50 px-4 text-sm text-neutral-600"
                key={channel}
              >
                <AtSign aria-hidden="true" size={17} />
                <span>{channel}</span>
                <span className="ml-auto text-xs text-neutral-400">
                  Link not published
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
