import { FileText, Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { AdminBlog } from '../../lib/admin-api'
import { formatBlogDate } from '../../lib/blog-api'

export default function AdminBlogList({
  blogs,
  onEdit,
}: {
  blogs: AdminBlog[]
  onEdit: (blog: AdminBlog) => void
}) {
  if (blogs.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
        <FileText className="mx-auto text-neutral-400" size={28} />
        <h2 className="mt-3 text-base font-semibold">No blog posts yet</h2>
        <p className="mt-1 text-sm text-neutral-500">
          Create a post and save it as a draft or publish it for customers.
        </p>
      </section>
    )
  }

  return (
    <section aria-label="Blog posts" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {blogs.map((blog) => (
        <article
          className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          key={blog._id}
        >
          <div className="relative aspect-[16/9] overflow-hidden bg-stone-100">
            {blog.coverImage ? (
              <img
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
                src={blog.coverImage.url}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-neutral-300">
                <FileText size={32} />
              </div>
            )}
            <span
              className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                blog.status === 'published'
                  ? 'bg-emerald-50 text-emerald-800'
                  : 'bg-white/95 text-neutral-600'
              }`}
            >
              {blog.status}
            </span>
          </div>
          <div className="p-5">
            <p className="text-xs text-neutral-500">
              {blog.publishedAt ? `Published ${formatBlogDate(blog.publishedAt)}` : 'Not published'}
            </p>
            <h2 className="mt-2 line-clamp-2 text-lg font-semibold leading-6">{blog.title}</h2>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-600">{blog.excerpt}</p>
            <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
              <button
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-neutral-950 px-4 text-sm font-semibold text-white transition hover:bg-neutral-800"
                onClick={() => onEdit(blog)}
                type="button"
              >
                <Pencil size={15} />
                Edit
              </button>
              {blog.status === 'published' && (
                <Link
                  className="text-sm font-medium text-neutral-600 underline-offset-4 hover:text-neutral-950 hover:underline"
                  rel="noreferrer"
                  target="_blank"
                  to={`/blog/${blog.slug}`}
                >
                  View post
                </Link>
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
