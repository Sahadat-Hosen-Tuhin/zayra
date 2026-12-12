export function getSiteUrl(): string {
  const configuredUrl = import.meta.env.VITE_SITE_URL
  if (configuredUrl) return new URL(configuredUrl).origin
  return typeof window === 'undefined' ? '' : window.location.origin
}
