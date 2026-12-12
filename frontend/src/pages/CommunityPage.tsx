import { ArrowRight, MessageCircle, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'
import shirtImage from '../assets/categories/shirt-collection.webp'
import setImage from '../assets/categories/set-collection.webp'
import winterImage from '../assets/series/winter-collections.webp'

const styleIdeas = [
  {
    title: 'Everyday shirts',
    description: 'Simple pieces to build a look around.',
    image: shirtImage,
    imageAlt: 'Shirt from the Zayra clothing collection',
  },
  {
    title: 'Coordinated sets',
    description: 'Matching pieces with an easy, considered feel.',
    image: setImage,
    imageAlt: 'Coordinated clothing set from the Zayra collection',
  },
  {
    title: 'Seasonal layers',
    description: 'Outerwear and layers for changing plans.',
    image: winterImage,
    imageAlt: 'Seasonal jacket from the Zayra collection',
  },
]

const communityChannels = ['Facebook', 'Instagram', 'TikTok']

export default function CommunityPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Explore Zayra style inspiration and find out where to connect with the community."
        title="Community | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 md:px-9">
        <section
          aria-labelledby="community-title"
          className="rounded-[28px] bg-white p-6 sm:p-10 lg:p-14"
        >
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Zayra Community
              </p>
              <h1
                className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
                id="community-title"
              >
                Style is better when it is shared.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-6 text-neutral-600 sm:text-base sm:leading-7">
                Explore the collections and find inspiration for your next
                look. Official social profiles and community spaces are not
                connected to the storefront yet.
              </p>
              <Link
                className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                to="/"
              >
                Explore Zayra <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="col-span-2 overflow-hidden rounded-[22px] bg-stone-100">
                <img
                  alt={styleIdeas[2].imageAlt}
                  className="h-52 w-full object-cover sm:h-64"
                  fetchPriority="high"
                  src={styleIdeas[2].image}
                />
              </div>
              <div className="overflow-hidden rounded-[22px] bg-stone-100">
                <img
                  alt={styleIdeas[0].imageAlt}
                  className="h-36 w-full object-cover sm:h-44"
                  loading="lazy"
                  src={styleIdeas[0].image}
                />
              </div>
              <div className="overflow-hidden rounded-[22px] bg-stone-100">
                <img
                  alt={styleIdeas[1].imageAlt}
                  className="h-36 w-full object-cover sm:h-44"
                  loading="lazy"
                  src={styleIdeas[1].image}
                />
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="community-style-title"
          className="mx-auto mt-14 max-w-6xl"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              A little inspiration
            </p>
            <h2
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              id="community-style-title"
            >
              Find your kind of style.
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              These are collection themes from the storefront, not customer
              submissions or testimonials.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {styleIdeas.map((idea) => (
              <article
                className="overflow-hidden rounded-[24px] bg-white"
                key={idea.title}
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    alt={idea.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    loading="lazy"
                    src={idea.image}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold">{idea.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    {idea.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="community-channels-title"
          className="mx-auto mt-12 max-w-6xl rounded-[28px] bg-neutral-950 p-6 text-white sm:p-9"
        >
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10">
                <UsersRound aria-hidden="true" size={20} />
              </span>
              <h2
                className="mt-4 text-2xl font-semibold tracking-tight"
                id="community-channels-title"
              >
                Community channels are coming later.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
                We have not published verified Facebook, Instagram, or TikTok
                links yet. We will add them here when the official profiles
                are ready.
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-3 md:grid-cols-1">
              {communityChannels.map((channel) => (
                <span
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-xs text-white/75"
                  key={channel}
                >
                  <MessageCircle aria-hidden="true" size={15} />
                  {channel}
                  <span className="ml-auto text-white/45">Not linked</span>
                </span>
              ))}
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
              to="/faq"
            >
              Browse FAQs <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-medium text-white transition hover:bg-white/10"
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
