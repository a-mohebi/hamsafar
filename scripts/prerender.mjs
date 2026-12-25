// پیش‌رندر صفحه در زمان بیلد:
// ۱) کل محتوای React داخل dist/index.html قرار می‌گیرد تا موتورهای جست‌وجو و پیش‌نمایش لینک‌ها متن را ببینند.
// ۲) تگ‌های canonical / og:url و داده ساختاریافته (JSON-LD) از روی src/content/site.ts ساخته می‌شوند.
// ۳) برای هر راهنما (src/content/guides.ts) صفحه جدا با متا و Article JSON-LD ساخته می‌شود.
// ۴) robots.txt و sitemap.xml تولید می‌شوند.
// دامنه سایت از متغیر محیطی SITE_URL (یا فایل .env) خوانده می‌شود، مثلاً SITE_URL=https://hamsafar.ir
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-server')

const siteUrl = (process.env.SITE_URL ?? '').trim().replace(/\/+$/, '')
if (!siteUrl) {
  console.warn(
    '\n⚠️  SITE_URL تنظیم نشده است؛ canonical، og:url و sitemap ساخته نمی‌شوند و آدرس تصاویر نسبی می‌ماند.\n' +
      '   دامنه را در فایل .env (SITE_URL=https://example.ir) یا متغیر محیطی بیلد تنظیم کنید.\n',
  )
}

const serverEntry = (await readdir(serverDir)).find((file) => /^entry-server\.(m?js)$/.test(file))
const { render, siteContent, guides, guidePath } = await import(
  pathToFileURL(path.join(serverDir, serverEntry)).href
)

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const absolute = (url) => (siteUrl ? `${siteUrl}${url}` : url)

// ── داده ساختاریافته از یک منبع (site.ts) تا سؤالات متداول دو جا تکرار نشوند ──
const sameAs = siteContent.footer.social.map((link) => link.href).filter((href) => /^https?:\/\//.test(href))
// بدون SITE_URL شناسه‌ها نسبی می‌شوند و معتبر نیستند؛ در آن حالت @id حذف می‌شود.
const orgId = siteUrl ? `${siteUrl}/#organization` : undefined
const organization = {
  '@type': 'Organization',
  ...(orgId && { '@id': orgId }),
  name: siteContent.brand.name,
  slogan: siteContent.brand.slogan,
  description: siteContent.hero.paragraphs[0],
  logo: { '@type': 'ImageObject', url: absolute('/icon-512.png') },
  ...(siteUrl && { url: `${siteUrl}/` }),
  ...(sameAs.length > 0 && { sameAs }),
}
const website = {
  '@type': 'WebSite',
  ...(siteUrl && { '@id': `${siteUrl}/#website` }),
  name: siteContent.brand.name,
  inLanguage: 'fa-IR',
  description: siteContent.hero.paragraphs[0],
  publisher: orgId ? { '@id': orgId } : { '@type': 'Organization', name: siteContent.brand.name },
  ...(siteUrl && { url: `${siteUrl}/` }),
}
const faqPage = {
  '@type': 'FAQPage',
  ...(siteUrl && { '@id': `${siteUrl}/#faq` }),
  inLanguage: 'fa-IR',
  name: `${siteContent.faq.title} ${siteContent.brand.name}`,
  mainEntity: siteContent.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}
const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [organization, website, faqPage],
}).replace(/</g, '\\u003c')

// ── پیش‌بارگذاری فونت عربی/فارسی (تنها فونتی که در نمای اول لازم است) ──
const assets = await readdir(path.join(dist, 'assets'))
const arabicFont = assets.find((file) => /^vazirmatn-arabic-wght-normal-.*\.woff2$/.test(file))

const fontPreload =
  arabicFont && `<link rel="preload" as="font" type="font/woff2" href="/assets/${arabicFont}" crossorigin />`
const ldScript = (graph) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`

const templatePath = path.join(dist, 'index.html')
const template = await readFile(templatePath, 'utf8')

// جایگزینی مقدار یک تگ متا یا title در قالب؛ اگر پیدا نشود بیلد متوقف می‌شود تا صفحه با متای اشتباه منتشر نشود.
const setTag = (html, pattern, replacement) => {
  if (!pattern.test(html)) throw new Error(`تگ موردنظر در index.html پیدا نشد: ${pattern}`)
  return html.replace(pattern, replacement)
}

function buildPage({ pagePath, head, title, description, ogType }) {
  let html = template.replaceAll('%SITE_URL%', siteUrl)
  if (title) {
    const t = escapeHtml(title)
    html = setTag(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`)
    html = setTag(html, /(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    html = setTag(html, /(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
  }
  if (description) {
    const d = escapeHtml(description)
    html = setTag(html, /(<meta\s+name="description"\s+content=")[^"]*/, `$1${d}`)
    html = setTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*/, `$1${d}`)
    html = setTag(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*/, `$1${d}`)
  }
  if (ogType) html = setTag(html, /(<meta property="og:type" content=")[^"]*/, `$1${ogType}`)
  if (pagePath !== '/') {
    // تصویر هیرو فقط در صفحه اصلی است؛ پیش‌بارگذاری آن در صفحات دیگر پهنای باند هدر می‌دهد.
    html = html
      .replace(/\s*<!--[^>]*هیرو[^>]*-->/, '')
      .replace(/\s*<link\s+rel="preload"\s+as="image"[^>]*\/>/g, '')
  }
  const pageUrl = siteUrl && `${siteUrl}${pagePath}`
  const tags = [
    fontPreload,
    pageUrl && `<link rel="canonical" href="${escapeHtml(pageUrl)}" />`,
    pageUrl && `<meta property="og:url" content="${escapeHtml(pageUrl)}" />`,
    ...head,
  ]
    .filter(Boolean)
    .join('\n    ')
  html = html.replace('<!--app-head-->', tags).replace('<!--app-html-->', render(pagePath))
  if (html.includes('<!--app-html-->') || html.includes('%SITE_URL%')) {
    throw new Error(`جایگذاری قالب برای ${pagePath} ناقص ماند.`)
  }
  return html
}

// ── صفحه اصلی ──
await writeFile(
  templatePath,
  buildPage({ pagePath: '/', head: [`<script type="application/ld+json">${jsonLd}</script>`] }),
)

// ── صفحات راهنما ──
for (const guide of guides) {
  const pagePath = guidePath(guide.slug)
  const pageUrl = siteUrl ? `${siteUrl}${pagePath}` : undefined
  const article = {
    '@type': 'Article',
    ...(pageUrl && { '@id': `${pageUrl}#article`, url: pageUrl, mainEntityOfPage: pageUrl }),
    headline: guide.title,
    description: guide.description,
    inLanguage: 'fa-IR',
    datePublished: guide.published,
    dateModified: guide.updated,
    image: absolute('/images/og-image.jpg'),
    author: orgId ? { '@id': orgId } : { '@type': 'Organization', name: siteContent.brand.name },
    publisher: orgId ? { '@id': orgId } : { '@type': 'Organization', name: siteContent.brand.name },
  }
  const breadcrumb = siteUrl && {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: siteContent.brand.name, item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'راهنمای سفر', item: `${siteUrl}/#guides` },
      { '@type': 'ListItem', position: 3, name: guide.shortTitle, item: pageUrl },
    ],
  }
  const html = buildPage({
    pagePath,
    title: guide.metaTitle,
    description: guide.description,
    ogType: 'article',
    head: [
      `<meta property="article:published_time" content="${guide.published}" />`,
      `<meta property="article:modified_time" content="${guide.updated}" />`,
      ldScript([organization, article, breadcrumb].filter(Boolean)),
    ],
  })
  const outDir = path.join(dist, pagePath)
  await mkdir(outDir, { recursive: true })
  await writeFile(path.join(outDir, 'index.html'), html)
}

// ── robots.txt و sitemap.xml ──
const robots = ['User-agent: *', 'Allow: /', siteUrl && `\nSitemap: ${siteUrl}/sitemap.xml`]
  .filter(Boolean)
  .join('\n')
await writeFile(path.join(dist, 'robots.txt'), `${robots}\n`)

if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10)
  const entries = [
    { loc: `${siteUrl}/`, lastmod: today },
    ...guides.map((guide) => ({ loc: `${siteUrl}${guidePath(guide.slug)}`, lastmod: guide.updated })),
  ]
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((entry) => `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n  </url>`).join('\n')}
</urlset>
`
  await writeFile(path.join(dist, 'sitemap.xml'), sitemap)
}

await rm(serverDir, { recursive: true, force: true })
console.log(`✓ پیش‌رندر ${guides.length + 1} صفحه انجام شد${siteUrl ? ` برای ${siteUrl}` : ''}`)
