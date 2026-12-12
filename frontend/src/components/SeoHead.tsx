import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import fallbackImage from '../assets/hero-section-image.webp'
import { getSiteUrl } from '../lib/seo'

interface SeoHeadProps {
  title: string
  description: string
  image?: string
  type?: 'website' | 'product' | 'article'
  noindex?: boolean
  structuredData?: unknown
}

function setMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }

  element.content = content
}

export default function SeoHead({
  title,
  description,
  image,
  type = 'website',
  noindex = false,
  structuredData,
}: SeoHeadProps) {
  const { pathname } = useLocation()
  const structuredDataText = structuredData
    ? JSON.stringify(structuredData).replace(/</g, '\\u003c')
    : ''

  useEffect(() => {
    const siteUrl = getSiteUrl()
    const canonicalUrl = new URL(pathname, `${siteUrl}/`).href
    const socialImage = new URL(image || fallbackImage, `${siteUrl}/`).href
    const fullDescription = description.replace(/\s+/g, ' ').trim()
    const normalizedDescription =
      fullDescription.length > 160
        ? `${fullDescription.slice(0, 157).trimEnd()}...`
        : fullDescription

    document.title = title
    setMetaTag('name', 'description', normalizedDescription)
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setMetaTag('property', 'og:type', type)
    setMetaTag('property', 'og:site_name', 'Zayra')
    setMetaTag('property', 'og:title', title)
    setMetaTag('property', 'og:description', normalizedDescription)
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:image', socialImage)
    setMetaTag('name', 'twitter:card', 'summary_large_image')
    setMetaTag('name', 'twitter:title', title)
    setMetaTag('name', 'twitter:description', normalizedDescription)
    setMetaTag('name', 'twitter:image', socialImage)

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = canonicalUrl

    let structuredDataScript = document.head.querySelector<HTMLScriptElement>(
      '#seo-structured-data',
    )
    if (structuredDataText) {
      if (!structuredDataScript) {
        structuredDataScript = document.createElement('script')
        structuredDataScript.id = 'seo-structured-data'
        structuredDataScript.type = 'application/ld+json'
        document.head.append(structuredDataScript)
      }
      structuredDataScript.textContent = structuredDataText
    } else {
      structuredDataScript?.remove()
    }
  }, [description, image, noindex, pathname, structuredDataText, title, type])

  return null
}
