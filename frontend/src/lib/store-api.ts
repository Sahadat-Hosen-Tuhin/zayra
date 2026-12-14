import axios from 'axios'
import { apiBaseUrl } from './admin-api'

export const storeApi = axios.create({ baseURL: apiBaseUrl })

export interface StoreProduct {
  _id: string
  slug: string
  name: string
  brand?: string
  sections?: string[]
  type?: string
  category?: string
  price: number
  salePrice: number | null
  saleStartsAt: string | null
  saleEndsAt: string | null
  tags: ('new-arrival' | 'sale')[]
  imageUrl: string
}

export interface StoreProductImage {
  url: string
  isPrimary?: boolean
}

export interface StoreProductColor {
  name: string
  hex: string
  imageUrl: string | null
}

export interface StoreProductVariant {
  size: string
  colorName: string
  colorHex: string
  stock: number
  extraPrice: number
}

export interface StoreProductDetails extends StoreProduct {
  description: string
  brand?: string
  sections: string[]
  type: string
  sizeType: 'alphabet' | 'number' | 'kids-age' | 'free-size' | 'custom'
  sizes: string[]
  colors: StoreProductColor[]
  variants: StoreProductVariant[]
  images: StoreProductImage[]
  fit?: string | null
  fabric?: string | null
  careInstructions: string[]
  ageRange?: string | null
  construction?: 'stitched' | 'unstitched' | null
  modelHeight?: number | null
  modelSize?: string | null
  sizeChartImage?: StoreProductImage | null
}

export function getStoreApiError(error: unknown): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data.message ?? 'Could not load products. Please try again.'
  }

  return 'Could not load products. Please try again.'
}
