import { useState, type FormEvent } from 'react'
import { LoaderCircle, UploadCloud } from 'lucide-react'
import {
  adminApi,
  getAdminApiError,
  type AdminBlog,
} from '../../lib/admin-api'
import { createBlogSlug } from '../../lib/blog-api'

interface AdminBlogFormProps {
  blog?: AdminBlog
  onCancel: () => void
  onSaved: (blog: AdminBlog, warning?: string) => void
}

interface BlogFormValues {
  title: string
  slug: string
  excerpt: string
  content: string
  status: 'draft' | 'published'
}

const fieldClassName =
  'mt-2 h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-sm outline-none transition focus:border-neutral-950'
const labelClassName = 'block text-sm font-medium text-neutral-800'

export default function AdminBlogForm({
  blog,
  onCancel,
  onSaved,
}: AdminBlogFormProps) {
  const [values, setValues] = useState<BlogFormValues>({
    title: blog?.title ?? '',
    slug: blog?.slug ?? '',
    excerpt: blog?.excerpt ?? '',
    content: blog?.content ?? '',
    status: blog?.status ?? 'draft',
  })
  const [slugIsCustom, setSlugIsCustom] = useState(Boolean(blog))
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  function updateTitle(title: string) {
    setValues((current) => ({
      ...current,
      title,
      slug: slugIsCustom ? current.slug : createBlogSlug(title),
    }))
  }

  function selectCover(file?: File) {
    setError('')
    if (!file) {
      setCoverFile(null)
      return
    }

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Choose a JPG, PNG, or WebP cover image.')
      return
    }
    if (file.size > 8 * 1024 * 1024) {
      setError('Cover image must be 8 MB or smaller.')
      return
    }

    setCoverFile(file)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSaving(true)

    const formData = new FormData()
    formData.append('data', JSON.stringify(values))
    if (coverFile) formData.append('coverImage', coverFile)

    try {
      const response = blog
        ? await adminApi.patch<{ blog: AdminBlog; warning?: string }>(
            `/admin/blogs/${blog._id}`,
            formData,
          )
        : await adminApi.post<{ blog: AdminBlog; warning?: string }>(
            '/admin/blogs',
            formData,
          )

      onSaved(response.data.blog, response.data.warning)
    } catch (requestError) {
      setError(getAdminApiError(requestError, 'Could not save this blog post.'))
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form
      className="max-w-4xl rounded-2xl border border-stone-200 bg-white p-5 sm:p-8"
      onSubmit={(event) => void submit(event)}
    >
      {error && (
        <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClassName}>
          Post title
          <input
            className={fieldClassName}
            maxLength={160}
            minLength={4}
            onChange={(event) => updateTitle(event.target.value)}
            placeholder="A thoughtful title for your story"
            required
            value={values.title}
          />
        </label>
        <label className={labelClassName}>
          URL slug
          <input
            className={fieldClassName}
            maxLength={180}
            minLength={2}
            onChange={(event) => {
              setSlugIsCustom(true)
              setValues((current) => ({ ...current, slug: createBlogSlug(event.target.value) }))
            }}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            required
            value={values.slug}
          />
          <span className="mt-1 block text-xs font-normal text-neutral-500">
            Article URL: /blog/{values.slug || 'your-post'}
          </span>
        </label>
      </div>

      <label className={`${labelClassName} mt-5`}>
        Short summary
        <textarea
          className="mt-2 min-h-24 w-full rounded-xl border border-stone-200 bg-white p-4 text-sm outline-none transition focus:border-neutral-950"
          maxLength={280}
          minLength={20}
          onChange={(event) =>
            setValues((current) => ({ ...current, excerpt: event.target.value }))
          }
          placeholder="A short introduction shown on the blog page."
          required
          value={values.excerpt}
        />
        <span className="mt-1 block text-right text-xs font-normal text-neutral-500">
          {values.excerpt.length}/280
        </span>
      </label>

      <label className={`${labelClassName} mt-5`}>
        Article content
        <textarea
          className="mt-2 min-h-80 w-full rounded-xl border border-stone-200 bg-white p-4 text-sm leading-7 outline-none transition focus:border-neutral-950"
          maxLength={20000}
          minLength={20}
          onChange={(event) =>
            setValues((current) => ({ ...current, content: event.target.value }))
          }
          placeholder="Write the article here. Separate paragraphs with a blank line."
          required
          value={values.content}
        />
        <span className="mt-1 block text-xs font-normal text-neutral-500">
          Plain text only. Separate paragraphs with a blank line.
        </span>
      </label>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className={labelClassName}>
          Publishing status
          <select
            className={fieldClassName}
            onChange={(event) => {
              const status = event.target.value === 'published' ? 'published' : 'draft'
              setValues((current) => ({
                ...current,
                status,
              }))
            }}
            value={values.status}
          >
            <option value="draft">Save as draft</option>
            <option value="published">Publish now</option>
          </select>
        </label>
        <div>
          <label className={labelClassName}>
            Cover image <span className="font-normal text-neutral-500">(optional)</span>
            <span className="mt-2 flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-stone-200 px-4 text-sm text-neutral-600 transition hover:border-neutral-500">
              <UploadCloud size={17} />
              <span className="truncate">{coverFile?.name ?? 'Choose JPG, PNG, or WebP'}</span>
              <input
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(event) => selectCover(event.target.files?.[0])}
                type="file"
              />
            </span>
          </label>
          {blog?.coverImage?.url && !coverFile && (
            <p className="mt-2 text-xs text-neutral-500">The current cover remains unless replaced.</p>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-stone-100 pt-5">
        <button
          className="h-11 rounded-xl border border-stone-200 px-5 text-sm font-semibold text-neutral-700 transition hover:bg-stone-50"
          onClick={onCancel}
          type="button"
        >
          Cancel
        </button>
        <button
          className="inline-flex h-11 min-w-36 items-center justify-center gap-2 rounded-xl bg-neutral-950 px-5 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSaving}
          type="submit"
        >
          {isSaving && <LoaderCircle className="animate-spin" size={16} />}
          {isSaving ? 'Saving…' : values.status === 'published' ? 'Publish post' : 'Save draft'}
        </button>
      </div>
    </form>
  )
}
