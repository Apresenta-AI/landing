// Grava a página inicial já renderizada em cada idioma: dist/index.html (pt), dist/en/ e dist/es/.
// Roda depois de `vite build` e de `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' }
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function swap(html, re, value, label) {
  if (!re.test(html)) throw new Error(`prerender: não achei ${label} no index.html`)
  return html.replace(re, value)
}

for (const locale of ['pt', 'en', 'es']) {
  const { title, description } = ssr.SEO[locale]
  const url = ssr.pageUrl(locale)
  let html = template
  html = swap(html, /<html lang="[^"]*"/, `<html lang="${HTML_LANG[locale]}"`, '<html lang>')
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`, '<title>')
  html = swap(html, /(<meta\s+name="description"\s+content=")[^"]*"/, `$1${esc(description)}"`, 'description')
  html = swap(html, /(<link rel="canonical" href=")[^"]*"/, `$1${url}"`, 'canonical')
  html = swap(html, /(<meta property="og:url" content=")[^"]*"/, `$1${url}"`, 'og:url')
  html = swap(html, /(<meta property="og:locale" content=")[^"]*"/, `$1${ssr.OG_LOCALE[locale]}"`, 'og:locale')
  html = swap(html, /(<meta property="og:title" content=")[^"]*"/, `$1${esc(title)}"`, 'og:title')
  html = swap(html, /(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${esc(description)}"`, 'og:description')
  html = swap(html, /(<meta name="twitter:title" content=")[^"]*"/, `$1${esc(title)}"`, 'twitter:title')
  html = swap(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*"/, `$1${esc(description)}"`, 'twitter:description')
  html = swap(html, /"inLanguage": "[^"]*"/, `"inLanguage": "${HTML_LANG[locale]}"`, 'JSON-LD inLanguage')
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${ssr.render(locale)}</div>`, '#root')
  const dir = locale === 'pt' ? dist : path.join(dist, locale)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html)
  console.log(`prerender: ${path.relative(root, path.join(dir, 'index.html'))} (${Math.round(html.length / 1024)} kB)`)
}
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
