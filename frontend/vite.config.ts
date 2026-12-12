import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiOrigin = new URL(
    env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  ).origin
  const siteUrl = env.VITE_SITE_URL ? new URL(env.VITE_SITE_URL).origin : null

  return {
    devtools: {
      apply: 'serve',
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'zayra-robots-txt',
        apply: 'build',
        generateBundle() {
          const sitemapDirective = siteUrl
            ? `Sitemap: ${siteUrl}/sitemap.xml\n`
            : ''
          this.emitFile({
            type: 'asset',
            fileName: 'robots.txt',
            source: `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n${sitemapDirective}`,
          })
        },
      },
    ],
    server: {
      proxy: {
        '/robots.txt': { target: apiOrigin, changeOrigin: true },
        '/sitemap.xml': { target: apiOrigin, changeOrigin: true },
      },
    },
  }
})
