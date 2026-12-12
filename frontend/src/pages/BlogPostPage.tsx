import axios from 'axios'
import { ArrowLeft, ArrowRight, FileText, LoaderCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import SeoHead from '../components/SeoHead'
import {
  formatBlogDate,
  getBlogApiError,
  type BlogPost,
} from '../lib/blog-api'
import { getSiteUrl } from '../lib/seo'
import { storeApi } from '../lib/store-api'

interface BlogArticle extends BlogPost {
  content: string
  publishedAt: string
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const [post, setPost] = useState<BlogArticle | null>(null)
  const [error, setError] = useState('')
  const [isNotFound, setIsNotFound] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true

    async function loadPost() {
      setIsLoading(true)
      setError('')
      setIsNotFound(false)
      setPost(null)

      try {
        const response = await storeApi.get<{ post: BlogArticle }>(
          `/blogs/${encodeURIComponent(slug ?? '')}`,
        )
        if (active) setPost(response.data.post)
      } catch (requestError) {
        if (!active) return
        if (axios.isAxiosError(requestError) && requestError.response?.status === 404) {
          setIsNotFound(true)
        } else {
          setError(getBlogApiError(requestError, 'Could not load this journal post.'))
        }
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void loadPost()
    return () => {
      active = false
    }
  }, [reloadKey, slug])

  const title = post ? `${post.title} | Zayra Journal` : 'Zayra Journal'
  const description =
    post?.excerpt ?? 'Style ideas and useful clothing guides from the Zayra journal.'
  const wordCount = post?.content.trim().split(/\s+/).filter(Boolean).length ?? 0
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200))
  const paragraphs = post?.content
    .trim()
    .split(/\n\s*\n/)
    .filter((paragraph) => paragraph.trim()) ?? []

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f4f4] text-neutral-950">
      <SeoHead
        description={description}
        image={post?.coverImage?.url}
        type="article"
        structuredData={
          post
            ? {
                '@context': 'https://schema.org',
                '@type': 'BlogPosting',
                headline: post.title,
                description: post.excerpt,
                datePublished: post.publishedAt,
                dateModified: post.updatedAt,
                mainEntityOfPage: `${getSiteUrl()}/blog/${encodeURIComponent(post.slug)}`,
                ...(post.coverImage?.url ? { image: [post.coverImage.url] } : {}),
                publisher: { '@type': 'Organization', name: 'Zayra' },
              }
            : undefined
        }
        title={title}
      />
      <Header />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-20 pt-8 sm:px-6 sm:pt-12 md:px-9">
        <Link
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
          to="/blog"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to journal
        </Link>

        {isLoading ? (
          <div
            aria-label="Loading journal post"
            aria-live="polite"
            className="flex min-h-[50vh] items-center justify-center text-neutral-500"
          >
            <LoaderCircle aria-hidden="true" className="animate-spin" size={28} />
          </div>
        ) : post ? (
          <article className="mx-auto mt-8 max-w-4xl">
            <header className="rounded-[28px] bg-white px-6 py-8 sm:px-10 sm:py-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Zayra Journal
              </p>
              <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-neutral-600">
                {post.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-500">
                <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
                <span aria-hidden="true">·</span>
                <span>{readingMinutes} min read</span>
              </div>
            </header>

            {post.coverImage ? (
              <div className="mt-5 overflow-hidden rounded-[28px] bg-stone-200">
                <img
                  alt={post.title}
                  className="max-h-[620px] w-full object-cover"
                  fetchPriority="high"
                  src={post.coverImage.url}
                />
              </div>
            ) : (
              <div className="mt-5 grid min-h-56 place-items-center rounded-[28px] bg-stone-200 text-neutral-400">
                <FileText aria-hidden="true" size={34} />
              </div>
            )}

            <div className="mt-5 rounded-[28px] bg-white px-6 py-8 sm:px-10 sm:py-12">
              <div className="mx-auto max-w-3xl space-y-6 text-base leading-8 text-neutral-700">
                {paragraphs.map((paragraph, index) => (
                  <p className="whitespace-pre-line" key={`${index}-${paragraph.slice(0, 24)}`}>
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
            </div>

            <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[28px] bg-[#eae6e1] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  Keep exploring
                </p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight">
                  Find your next favorite piece.
                </h2>
              </div>
              <Link
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-700"
                to="/"
              >
                Explore the collection <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </section>
          </article>
        ) : (
          <section className="mx-auto mt-10 max-w-2xl rounded-[28px] bg-white px-6 py-14 text-center">
            <FileText aria-hidden="true" className="mx-auto text-neutral-400" size={30} />
            <h1 className="mt-4 text-2xl font-semibold tracking-tight">
              {isNotFound ? 'Post not found' : 'This story is unavailable'}
            </h1>
            <p className="mt-2 text-sm leading-6 text-neutral-600" role={error ? 'alert' : undefined}>
              {isNotFound
                ? 'This post may have been unpublished or the link may have changed.'
                : error || 'We could not load this journal post.'}
            </p>
            {error && !isNotFound && (
              <button
                className="mt-5 rounded-full border border-stone-200 px-5 py-2.5 text-sm font-medium transition hover:bg-stone-50"
                onClick={() => setReloadKey((current) => current + 1)}
                type="button"
              >
                Try again
              </button>
            )}
            <Link
              className="mt-6 inline-flex min-h-11 items-center rounded-full bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-700"
              to="/blog"
            >
              Return to the journal
            </Link>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
