import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Domain resmi. Bisa ditimpa lewat env SITE_URL saat build bila perlu.
const withHttps = (value) =>
  value ? (value.startsWith('http') ? value : `https://${value}`) : ''

const siteUrl = withHttps(
  process.env.SITE_URL || 'https://niskalateknokreasi.com'
).replace(/\/$/, '')

const siteUrlPlugin = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
}

export default defineConfig({
  plugins: [react(), siteUrlPlugin],
})
