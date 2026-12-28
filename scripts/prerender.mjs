/**
 * Build step: renders every route to static HTML so search engines and link
 * previews see real content, and writes sitemap.xml and robots.txt.
 * Run after `vite build` and `vite build --ssr` (see package.json "build").
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, staticRoutes, company } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

// React 19 emits <title>/<meta>/<link> inline; move them into <head>, marked so
// the client can drop these static copies before React takes over.
const HEAD_TAG = /<title>[\s\S]*?<\/title>|<meta\s[^>]*?\/?>|<link\s[^>]*?rel="canonical"[^>]*?\/?>/g

function page(url) {
  const html = render(url)
  const head = []
  const body = html.replace(HEAD_TAG, (tag) => {
    head.push(tag.replace(/^<(\w+)/, '<$1 data-ssr=""'))
    return ''
  })
  return template
    .replace('<!--head-->', head.join('\n    '))
    .replace('<div id="root"><!--app--></div>', `<div id="root" data-route="${url}">${body}</div>`)
}

for (const url of staticRoutes) {
  const html = page(url)
  // Directory style (/about/index.html) plus a flat twin (/about.html), so the page is served
  // correctly whether the host maps /about to a folder index or to a .html file.
  const files = url === '/' ? [join(dist, 'index.html')] : [join(dist, url.slice(1), 'index.html'), join(dist, `${url.slice(1)}.html`)]
  for (const file of files) {
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }
  console.log('  prerendered', url)
}
await writeFile(join(dist, '404.html'), page('/404'))
console.log('  prerendered /404 -> 404.html')

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes.map((u) => `  <url><loc>${company.siteUrl}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${company.siteUrl}/sitemap.xml\n`)
console.log('  wrote sitemap.xml and robots.txt')

// Temporary SSR bundle. On Windows a file watcher can briefly lock it, so retry and never fail the build.
try {
  await rm(ssrDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
} catch (err) {
  console.warn(`  note: could not remove ${ssrDir} (${err.code}); it is git-ignored and safe to delete.`)
}
