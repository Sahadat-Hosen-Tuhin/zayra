import {
  Cookie,
  CreditCard,
  Database,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'

const policyContents = [
  { id: 'overview', label: 'At a glance' },
  { id: 'information', label: 'Information we handle' },
  { id: 'use', label: 'How it is used' },
  { id: 'sharing', label: 'Service providers' },
  { id: 'cookies', label: 'Cookies & admin sign-in' },
  { id: 'orders-payments', label: 'Orders & payments' },
  { id: 'retention', label: 'Storage & retention' },
  { id: 'choices', label: 'Your choices' },
  { id: 'updates', label: 'Policy updates' },
]

const currentPractices = [
  {
    icon: Database,
    title: 'No customer accounts',
    description: 'The storefront currently has no shopper account feature.',
  },
  {
    icon: CreditCard,
    title: 'No online checkout',
    description: 'The site does not currently collect payment details.',
  },
  {
    icon: Cookie,
    title: 'No ad tracking configured',
    description: 'No analytics or advertising trackers are configured.',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Read how Zayra's storefront currently handles contact messages, admin sign-in, cookies, and service providers."
        title="Privacy Policy | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <header className="rounded-[28px] bg-white px-6 py-9 sm:px-10 sm:py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Zayra · Your information
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                Privacy, in plain language.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base">
                This page explains what information the Zayra storefront
                currently handles, why it is used, and which services help
                operate the site.
              </p>
            </div>
            <p className="shrink-0 text-xs text-neutral-500">
              Last updated: 7 December 2026
            </p>
          </div>
        </header>

        <div className="mx-auto mt-6 grid max-w-6xl grid-cols-1 items-start gap-5 md:mt-8 md:grid-cols-[230px_minmax(0,1fr)] md:gap-8">
          <nav
            aria-label="Privacy policy contents"
            className="rounded-[24px] bg-white p-5 md:sticky md:top-6"
          >
            <h2 className="text-sm font-semibold">On this page</h2>
            <ul className="mt-3 flex gap-2 overflow-x-auto pb-1 md:flex-col md:gap-1 md:overflow-visible md:pb-0">
              {policyContents.map((item) => (
                <li className="shrink-0" key={item.id}>
                  <a
                    className="inline-flex min-h-10 items-center rounded-full px-3 text-xs text-neutral-600 transition hover:bg-stone-100 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-neutral-950 md:w-full md:rounded-lg md:text-sm"
                    href={`#${item.id}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-4">
            <section
              aria-labelledby="overview-title"
              className="scroll-mt-6 rounded-[24px] bg-neutral-950 p-6 text-white sm:p-8"
              id="overview"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10">
                  <ShieldCheck aria-hidden="true" size={21} />
                </span>
                <div>
                  <h2
                    className="text-xl font-semibold tracking-tight sm:text-2xl"
                    id="overview-title"
                  >
                    What applies to the site today
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Zayra does not currently offer customer accounts or online
                    checkout. The contact form sends a message through the
                    backend only when email delivery is configured; messages
                    are not saved to the storefront database.
                  </p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {currentPractices.map((practice) => {
                  const Icon = practice.icon
                  return (
                    <div
                      className="rounded-2xl border border-white/15 bg-white/5 p-4"
                      key={practice.title}
                    >
                      <Icon
                        aria-hidden="true"
                        className="text-white/75"
                        size={18}
                      />
                      <h3 className="mt-3 text-sm font-medium">
                        {practice.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-white/65">
                        {practice.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </section>

            <section
              aria-labelledby="information-title"
              className="scroll-mt-6 rounded-[24px] bg-white p-6 sm:p-8"
              id="information"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-stone-100">
                  <Mail aria-hidden="true" size={18} />
                </span>
                <h2
                  className="text-xl font-semibold tracking-tight"
                  id="information-title"
                >
                  Information we handle
                </h2>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-6 text-neutral-600">
                <p>
                  If you use the contact form, we receive the name, phone
                  number or email address you provide, the selected subject,
                  your message, and an optional order number. Please do not
                  include passwords, card details, or other sensitive
                  information in a message.
                </p>
                <p>
                  The contact endpoint also processes request details such as
                  the IP address temporarily to apply its spam-prevention
                  limit. The limit is five requests per 15 minutes per
                  address; its counter is kept in server memory, not the
                  storefront database.
                </p>
                <p>
                  The admin area uses an administrator email and sign-in
                  session. The admin profile may contain a display name and
                  profile image. These are store-operator details, not
                  customer account data.
                </p>
              </div>
            </section>

            <section
              aria-labelledby="use-title"
              className="scroll-mt-6 rounded-[24px] bg-white p-6 sm:p-8"
              id="use"
            >
              <h2
                className="text-xl font-semibold tracking-tight"
                id="use-title"
              >
                How information is used
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-600 marker:text-neutral-400">
                <li>To read and reply to a message you send to Zayra.</li>
                <li>To identify an order when you choose to include its number.</li>
                <li>To reduce automated or repeated contact-form submissions.</li>
                <li>
                  To authenticate the store administrator and manage the
                  storefront.
                </li>
              </ul>
              <p className="mt-4 text-sm leading-6 text-neutral-600">
                The current storefront does not have configured advertising
                trackers or analytics tools.
              </p>
            </section>

            <section
              aria-labelledby="sharing-title"
              className="scroll-mt-6 rounded-[24px] bg-white p-6 sm:p-8"
              id="sharing"
            >
              <h2
                className="text-xl font-semibold tracking-tight"
                id="sharing-title"
              >
                Services that help operate the store
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-6 text-neutral-600">
                <p>
                  A successfully submitted contact message is sent to the
                  support mailbox through the SMTP email service configured by
                  the store operator. The email provider may process the
                  message under its own terms. The provider and retention
                  settings depend on the account configured for the store.
                </p>
                <p>
                  Product images and the administrator profile image are
                  handled by Cloudinary. MongoDB stores product catalogue
                  records and the administrator profile; contact-form
                  submissions are not written to that database.
                </p>
                <p>
                  We do not sell contact-form information. Information is
                  shared with the relevant service provider only where needed
                  to deliver the service described above.
                </p>
              </div>
            </section>

            <section
              aria-labelledby="cookies-title"
              className="scroll-mt-6 rounded-[24px] bg-white p-6 sm:p-8"
              id="cookies"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-stone-100">
                  <Cookie aria-hidden="true" size={18} />
                </span>
                <h2
                  className="text-xl font-semibold tracking-tight"
                  id="cookies-title"
                >
                  Cookies and admin sign-in
                </h2>
              </div>
              <p className="mt-5 text-sm leading-6 text-neutral-600">
                The public storefront does not currently use customer login
                cookies. When an administrator signs in, the site sets an
                HTTP-only session cookie limited to admin API paths. It is
                marked secure in production, uses SameSite=Lax, and expires
                after 12 hours. No advertising or analytics cookie is
                configured.
              </p>
            </section>

            <section
              aria-labelledby="orders-payments-title"
              className="scroll-mt-6 rounded-[24px] bg-white p-6 sm:p-8"
              id="orders-payments"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-stone-100">
                  <CreditCard aria-hidden="true" size={18} />
                </span>
                <h2
                  className="text-xl font-semibold tracking-tight"
                  id="orders-payments-title"
                >
                  Orders and payments
                </h2>
              </div>
              <p className="mt-5 text-sm leading-6 text-neutral-600">
                Online checkout and payment processing are not connected on
                this site. We therefore do not collect payment-card or
                checkout details through the storefront. If these features are
                introduced, this policy should be updated before they go live.
              </p>
            </section>

            <section
              aria-labelledby="retention-title"
              className="scroll-mt-6 rounded-[24px] bg-white p-6 sm:p-8"
              id="retention"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-stone-100">
                  <Database aria-hidden="true" size={18} />
                </span>
                <h2
                  className="text-xl font-semibold tracking-tight"
                  id="retention-title"
                >
                  Storage and retention
                </h2>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-6 text-neutral-600">
                <p>
                  Contact messages are delivered to the configured support
                  mailbox and are not saved in the storefront database. How
                  long an email remains available depends on the mailbox and
                  email-provider settings; Zayra has not published a fixed
                  deletion period.
                </p>
                <p>
                  Product and administrator profile records are kept in the
                  store database while they are needed to operate the site.
                  Images are handled according to the Cloudinary account
                  settings. The exact provider storage region and retention
                  configuration are not published here.
                </p>
              </div>
            </section>

            <section
              aria-labelledby="choices-title"
              className="scroll-mt-6 rounded-[24px] bg-white p-6 sm:p-8"
              id="choices"
            >
              <h2
                className="text-xl font-semibold tracking-tight"
                id="choices-title"
              >
                Your choices
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-600 marker:text-neutral-400">
                <li>
                  You can browse without creating a customer account; none is
                  currently offered.
                </li>
                <li>
                  The order number is optional. A phone number or email is
                  needed only if you want a reply to a contact request.
                </li>
                <li>
                  You may ask us to correct or remove information in a
                  submitted message through the contact page. We may need
                  enough details to locate the message.
                </li>
              </ul>
              <Link
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                to="/contact"
              >
                Contact Zayra
              </Link>
              <p className="mt-3 text-xs leading-5 text-neutral-500">
                The contact form can deliver messages only when the backend
                email service is configured.
              </p>
            </section>

            <section
              aria-labelledby="updates-title"
              className="scroll-mt-6 rounded-[24px] bg-white p-6 sm:p-8"
              id="updates"
            >
              <h2
                className="text-xl font-semibold tracking-tight"
                id="updates-title"
              >
                Policy updates
              </h2>
              <p className="mt-4 text-sm leading-6 text-neutral-600">
                This policy describes the storefront’s current implementation.
                If data practices or services change, the policy should be
                updated and the date at the top revised.
              </p>
              <p className="mt-4 text-xs text-neutral-500">
                Last updated: 7 December 2026
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
