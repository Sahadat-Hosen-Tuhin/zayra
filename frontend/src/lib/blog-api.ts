import axios from 'axios'

export interface BlogImage {
  url: string
  publicId?: string
}

export interface BlogPost {
  _id: string
  title: string
  slug: string
  excerpt: string
  content?: string
  coverImage?: BlogImage | null
  publishedAt?: string | null
  updatedAt: string
}

export function createBlogSlug(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function formatBlogDate(value?: string | null): string {
  if (!value) return ''

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function getBlogApiError(error: unknown, fallback: string): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data.message ?? fallback
  }

  return fallback
}
