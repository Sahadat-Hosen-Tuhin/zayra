import { ArrowRight, BriefcaseBusiness, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Current career and hiring information from Zayra."
        title="Careers | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <section
          aria-labelledby="careers-title"
          className="grid grid-cols-1 gap-5 md:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="flex min-h-[360px] flex-col items-start justify-center rounded-[28px] bg-white p-7 sm:min-h-[420px] sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Careers at Zayra
            </p>
            <h1
              className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
              id="careers-title"
            >
              Work with us, when roles open.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-6 text-neutral-600 sm:text-base sm:leading-7">
              There are no verified job openings or application details
              published on the storefront right now. We will list roles here
              when hiring information is ready.
            </p>
          </div>
          <aside className="flex min-h-[280px] flex-col justify-between rounded-[28px] bg-neutral-950 p-7 text-white sm:p-9">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10">
              <BriefcaseBusiness aria-hidden="true" size={22} />
            </span>
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Open positions
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                None listed
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/70">
                No careers inbox or formal application process has been
                published.
              </p>
            </div>
          </aside>
        </section>

        <section
          aria-labelledby="careers-interest-title"
          className="mx-auto mt-8 max-w-6xl rounded-[24px] border border-stone-200 bg-white p-6 sm:p-8"
        >
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-stone-100">
                <MessageCircle aria-hidden="true" size={18} />
              </span>
              <h2
                className="mt-4 text-xl font-semibold tracking-tight"
                id="careers-interest-title"
              >
                A question about future opportunities?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600">
                You can send a general enquiry through the contact form using
                “Other.” It is not a job application, and delivery requires the
                support email service to be configured.
              </p>
            </div>
            <Link
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-700"
              to="/contact"
            >
              General enquiry <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
