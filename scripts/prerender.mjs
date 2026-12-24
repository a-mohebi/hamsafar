// پیش‌رندر صفحه در زمان بیلد:
// ۱) کل محتوای React داخل dist/index.html قرار می‌گیرد تا موتورهای جست‌وجو و پیش‌نمایش لینک‌ها متن را ببینند.
// ۲) تگ‌های canonical / og:url و داده ساختاریافته (JSON-LD) از روی src/content/site.ts ساخته می‌شوند.
// ۳) robots.txt و sitemap.xml تولید می‌شوند.
// دامنه سایت از متغیر محیطی SITE_URL (یا فایل .env) خوانده می‌شود، مثلاً SITE_URL=https://hamsafar.ir
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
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
const { render, siteContent } = await import(pathToFileURL(path.join(serverDir, serverEntry)).href)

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
  description: siteContent.about.paragraphs[0],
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

const headTags = [
  arabicFont && `<link rel="preload" as="font" type="font/woff2" href="/assets/${arabicFont}" crossorigin />`,
  siteUrl && `<link rel="canonical" href="${escapeHtml(siteUrl)}/" />`,
  siteUrl && `<meta property="og:url" content="${escapeHtml(siteUrl)}/" />`,
  `<script type="application/ld+json">${jsonLd}</script>`,
]
  .filter(Boolean)
  .join('\n    ')

const templatePath = path.join(dist, 'index.html')
const template = await readFile(templatePath, 'utf8')
const html = template
  .replaceAll('%SITE_URL%', siteUrl)
  .replace('<!--app-head-->', headTags)
  .replace('<!--app-html-->', render())

if (html.includes('<!--app-html-->') || html.includes('%SITE_URL%')) {
  throw new Error('جایگذاری قالب index.html ناقص ماند.')
}
await writeFile(templatePath, html)

// ── robots.txt و sitemap.xml ──
const robots = ['User-agent: *', 'Allow: /', siteUrl && `\nSitemap: ${siteUrl}/sitemap.xml`]
  .filter(Boolean)
  .join('\n')
await writeFile(path.join(dist, 'robots.txt'), `${robots}\n`)

if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10)
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`
  await writeFile(path.join(dist, 'sitemap.xml'), sitemap)
}

await rm(serverDir, { recursive: true, force: true })
console.log(`✓ پیش‌رندر انجام شد${siteUrl ? ` برای ${siteUrl}` : ''}`)
