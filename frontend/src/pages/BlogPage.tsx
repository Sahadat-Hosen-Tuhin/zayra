import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'
import journalImage from '../assets/fashion_jackets_showcase_1200x750.webp'
import { getBlogApiError, formatBlogDate, type BlogPost } from '../lib/blog-api'
import { storeApi } from '../lib/store-api'

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true

    async function loadPosts() {
      setIsLoading(true)
      setError('')
      try {
        const response = await storeApi.get<{ posts: BlogPost[] }>('/blogs')
        if (active) setPosts(response.data.posts)
      } catch (requestError) {
        if (active) {
          setError(getBlogApiError(requestError, 'Could not load journal posts.'))
        }
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void loadPosts()
    return () => {
      active = false
    }
  }, [reloadKey])

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description="Read Zayra journal stories, style notes, and clothing care guides."
        title="Journal | Zayra"
      />
      <Header />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-20 pt-8 sm:px-6 sm:pt-12 md:px-9">
        <section
          aria-labelledby="journal-title"
          className="grid overflow-hidden rounded-[28px] bg-white md:min-h-[440px] md:grid-cols-[1fr_0.9fr]"
        >
          <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              The Zayra journal
            </p>
            <h1
              className="mt-4 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              id="journal-title"
            >
              Notes on dressing well.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-600 sm:text-base">
              Style ideas, thoughtful outfit notes, and useful guides for getting
              more from the pieces you wear.
            </p>
            <Link
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
              to="/"
            >
              Explore Zayra <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="min-h-[260px] overflow-hidden bg-stone-200 md:min-h-full">
            <img
              alt="A neutral-toned clothing collection"
              className="h-full min-h-[260px] w-full object-cover md:min-h-[440px]"
              fetchPriority="high"
              src={journalImage}
            />
          </div>
        </section>

        <section aria-labelledby="journal-posts-title" className="mt-14 sm:mt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Fresh from the journal
              </p>
              <h2
                className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                id="journal-posts-title"
              >
                Stories & style notes
              </h2>
            </div>
            {!isLoading && !error && posts.length > 0 && (
              <span className="text-sm text-neutral-500">
                {posts.length} {posts.length === 1 ? 'article' : 'articles'}
              </span>
            )}
          </div>

          {isLoading ? (
            <div
              aria-label="Loading journal posts"
              aria-live="polite"
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  aria-hidden="true"
                  className="animate-pulse overflow-hidden rounded-[24px] bg-white"
                  key={index}
                >
                  <div className="aspect-[4/3] bg-stone-200" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-1/3 rounded bg-stone-200" />
                    <div className="h-5 w-4/5 rounded bg-stone-200" />
                    <div className="h-4 w-full rounded bg-stone-100" />
                    <div className="h-4 w-2/3 rounded bg-stone-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="rounded-[24px] border border-red-100 bg-white px-6 py-12 text-center">
              <p className="text-sm text-red-700" role="alert">{error}</p>
              <button
                className="mt-4 rounded-full border border-stone-200 px-5 py-2.5 text-sm font-medium transition hover:bg-stone-50"
                onClick={() => setReloadKey((current) => current + 1)}
                type="button"
              >
                Try again
              </button>
            </div>
          ) : posts.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
              <FileText aria-hidden="true" className="mx-auto text-neutral-400" size={28} />
              <h3 className="mt-3 text-lg font-semibold">The journal is getting ready</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-neutral-600">
                There are no published stories yet. Check back when the first
                Zayra journal post is live.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  className="group overflow-hidden rounded-[24px] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/60"
                  key={post._id}
                >
                  <Link
                    aria-label={`Read ${post.title}`}
                    className="block overflow-hidden bg-stone-200"
                    to={`/blog/${post.slug}`}
                  >
                    {post.coverImage ? (
                      <img
                        alt={post.title}
                        className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                        src={post.coverImage.url}
                      />
                    ) : (
                      <div className="grid aspect-[4/3] place-items-center text-neutral-400">
                        <FileText aria-hidden="true" size={30} />
                      </div>
                    )}
                  </Link>
                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-medium uppercase tracking-[0.13em] text-neutral-500">
                      {formatBlogDate(post.publishedAt)}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold leading-7 tracking-tight">
                      <Link
                        className="transition hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                        to={`/blog/${post.slug}`}
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600">
                      {post.excerpt}
                    </p>
                    <Link
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-neutral-800"
                      to={`/blog/${post.slug}`}
                    >
                      Read story
                      <ArrowUpRight
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        size={16}
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
