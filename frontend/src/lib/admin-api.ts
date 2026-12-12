import axios from 'axios'
import type { BlogImage, BlogPost } from './blog-api'

export const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export const adminApi = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
})

export interface AdminProfile {
  email: string
  displayName: string | null
  avatarUrl: string | null
}

export interface AdminBlog extends BlogPost {
  content: string
  coverImage: BlogImage | null
  publishedAt: string | null
  status: 'draft' | 'published'
}

export interface AdminProduct {
  _id: string
  name: string
  description: string
  sku?: string
  brand?: string
  sections?: string[]
  type?: string
  category?: string
  tags?: ProductTag[]
  price: number
  salePrice?: number | null
  saleStartsAt?: string | null
  saleEndsAt?: string | null
  costPrice?: number | null
  stock: number
  imageUrl: string
  images?: ProductImage[]
  sizeType?: ProductSizeType
  sizes?: string[]
  colors?: ProductColor[]
  variants?: ProductVariant[]
  sizeChartImage?: ProductImage | null
  fabric?: string | null
  fit?: string | null
  status?: 'active' | 'draft'
  careInstructions?: string[]
  ageRange?: string | null
  construction?: 'stitched' | 'unstitched' | null
  modelHeight?: number | null
  modelSize?: string | null
  featured?: boolean
  createdAt: string
}

export type ProductTag = 'new-arrival' | 'sale'
export type ProductSizeType =
  | 'alphabet'
  | 'number'
  | 'kids-age'
  | 'free-size'
  | 'custom'

export interface ProductImage {
  url: string
  publicId: string
  isPrimary?: boolean
}

export interface ProductColor {
  name: string
  hex: string
  imageUrl?: string | null
}

export interface ProductVariant {
  size: string
  colorName: string
  colorHex: string
  stock: number
  extraPrice: number
}

export function getAdminApiError(error: unknown, fallback: string): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data.message ?? fallback
  }

  return fallback
}
