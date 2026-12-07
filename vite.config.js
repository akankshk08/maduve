import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { securityHeaders } from './security-headers.js'

/** Replaces %SITE_URL% in index.html so link previews get an absolute image URL. */
function siteUrlPlugin(siteUrl) {
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.SITE_URL || '').replace(/\/+$/, '')

  return {
    // Relative URLs so the site works at a domain root, in a sub-folder or on a preview host.
    base: './',
    plugins: [react(), siteUrlPlugin(siteUrl)],
    preview: { headers: securityHeaders },
    build: {
      target: 'es2020',
      // Hashed JS/CSS go to /static (cached forever); photos live in /assets.
      assetsDir: 'static',
      sourcemap: false,
      chunkSizeWarningLimit: 600,
    },
    test: {
      environment: 'node',
      include: ['src/**/*.test.js', 'tests/**/*.test.js'],
    },
  }
})
