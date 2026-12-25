// بررسی خروجی بیلد (dist) پیش از انتشار:
// ۱) وجود صفحات و فایل‌های اصلی
// ۲) نبود جای‌نگهدارهای قالب
// ۳) متاهای اصلی هر صفحه (title، description، canonical/og:url بر اساس SITE_URL، robots صفحه ۴۰۴، twitter:image:alt)
// ۴) اعتبار JSON-LD و فیلدهای اصلی Article
// ۵) سالم بودن لینک‌ها و فایل‌های داخلی
// ۶) sitemap.xml، robots.txt و llms.txt
// بدون وابستگی بیرونی اجرا می‌شود: node --env-file-if-exists=.env scripts/check-dist.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

const errors = []
const fail = (file, message) => errors.push(`${file}: ${message}`)
const rel = (file) => path.relative(dist, file).split(path.sep).join('/')

// SITE_URL با همان قواعد prerender.mjs: فقط دامنه، بدون مسیر، پارامتر یا #.
const rawSiteUrl = (process.env.SITE_URL ?? '').trim()
let siteUrl = ''
if (rawSiteUrl) {
  try {
    const parsed = new URL(rawSiteUrl)
    if (
      !['http:', 'https:'].includes(parsed.protocol) ||
      parsed.pathname !== '/' ||
      parsed.search ||
      parsed.hash
    ) {
      throw new Error('invalid')
    }
    siteUrl = parsed.origin
  } catch {
    console.error(`SITE_URL معتبر نیست: ${rawSiteUrl}`)
    process.exit(1)
  }
}

if (!existsSync(dist) || !statSync(dist).isDirectory()) {
  console.error('پوشه dist پیدا نشد؛ ابتدا npm run build را اجرا کنید.')
  process.exit(1)
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })

// مسیر یک URL داخلی را به فایل متناظر در dist نگاشت می‌کند.
const fileForUrlPath = (urlPath) => {
  const clean = urlPath.split('#')[0].split('?')[0]
  if (!clean.startsWith('/') || clean.includes('..')) return undefined
  const target = clean.endsWith('/') ? path.join(dist, clean, 'index.html') : path.join(dist, clean)
  return existsSync(target) && statSync(target).isFile() ? target : undefined
}

const isExternal = (ref) => /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)
const isValidDate = (value) =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))

const decodeAttr = (value) =>
  value.replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&')

const metaTagsOf = (html) =>
  [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map((match) => {
      const tag = match[0]
      const key = tag.match(/\b(?:name|property)="([^"]+)"/i)?.[1]
      const content = tag.match(/\bcontent="([^"]*)"/i)?.[1]
      return key ? { key, content: content === undefined ? '' : decodeAttr(content) } : null
    })
    .filter(Boolean)

// ── ۱) فایل‌های اصلی ──
const htmlFiles = walk(dist)
  .filter((file) => file.endsWith('.html'))
  .sort()
const relHtmlFiles = htmlFiles.map(rel)

for (const required of ['index.html', '404.html', 'guides/index.html', 'robots.txt', 'llms.txt']) {
  if (!existsSync(path.join(dist, required))) fail(required, 'فایل وجود ندارد')
}
const guidePageFiles = htmlFiles.filter(
  (file) => rel(file).startsWith('guides/') && rel(file) !== 'guides/index.html',
)
if (guidePageFiles.length === 0) fail('guides/', 'هیچ صفحه راهنمایی در dist پیدا نشد')

const sitemapPath = path.join(dist, 'sitemap.xml')
const robotsPath = path.join(dist, 'robots.txt')
const robots = existsSync(robotsPath) ? readFileSync(robotsPath, 'utf8') : ''
if (robots && !/^User-agent:\s*\*/m.test(robots)) fail('robots.txt', 'خط User-agent: * پیدا نشد')
if (robots && /^Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt', 'کل سایت با Disallow: / مسدود شده است')

let linkCount = 0
let jsonLdCount = 0
const allPagePaths = new Set(
  relHtmlFiles.map((file) => (file === 'index.html' ? '/' : '/' + file.replace(/index\.html$/, ''))),
)

// ── ۲) بررسی هر صفحه HTML ──
for (const file of htmlFiles) {
  const pageRel = rel(file)
  const html = readFileSync(file, 'utf8')
  const is404 = pageRel === '404.html'
  const pagePath = is404 ? '/404' : pageRel === 'index.html' ? '/' : '/' + pageRel.replace(/index\.html$/, '')
  const isGuide = pageRel.startsWith('guides/') && pageRel !== 'guides/index.html'
  const isHub = pageRel === 'guides/index.html'

  for (const placeholder of ['<!--app-head-->', '<!--app-html-->', '%SITE_URL%']) {
    if (html.includes(placeholder)) fail(pageRel, `جای‌نگهدار ${placeholder} در خروجی باقی مانده است`)
  }
  if (!/<html lang="fa-IR" dir="rtl"/i.test(html))
    fail(pageRel, 'تگ html باید lang="fa-IR" و dir="rtl" داشته باشد')

  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() ?? ''
  if (!title) fail(pageRel, 'عنوان <title> خالی است')

  const metas = metaTagsOf(html)
  const valuesOf = (key) => metas.filter((meta) => meta.key === key).map((meta) => meta.content)
  const getMeta = (key) => valuesOf(key)[0]

  const description = getMeta('description')?.trim() ?? ''
  if (!description) fail(pageRel, 'متای description خالی است')
  if (getMeta('og:title') !== decodeAttr(title)) fail(pageRel, 'og:title با <title> یکسان نیست')
  if (getMeta('og:description') !== description) fail(pageRel, 'og:description با description یکسان نیست')
  if (!getMeta('twitter:title')) fail(pageRel, 'متای twitter:title وجود ندارد')
  if (getMeta('twitter:description') !== description)
    fail(pageRel, 'twitter:description با description یکسان نیست')
  if (!getMeta('twitter:image')) fail(pageRel, 'متای twitter:image وجود ندارد')
  if (!getMeta('twitter:image:alt')?.trim()) fail(pageRel, 'متای twitter:image:alt وجود ندارد')

  // تصویر اشتراک‌گذاری باید با SITE_URL مطلق و بدون آن نسبی باشد و فایلش موجود باشد.
  const ogImage = getMeta('og:image') ?? ''
  if (siteUrl ? !ogImage.startsWith(`${siteUrl}/`) : !ogImage.startsWith('/')) {
    fail(
      pageRel,
      siteUrl ? 'og:image باید با SITE_URL مطلق باشد' : 'og:image باید نسبی باشد (SITE_URL تنظیم نشده)',
    )
  }
  const ogImagePath = ogImage.startsWith(siteUrl) && siteUrl ? ogImage.slice(siteUrl.length) : ogImage
  if (ogImagePath && !fileForUrlPath(ogImagePath)) fail(pageRel, `فایل og:image پیدا نشد: ${ogImage}`)

  const h1Count = (html.match(/<h1\b/gi) ?? []).length
  if (h1Count !== 1) fail(pageRel, `باید دقیقاً یک <h1> داشته باشد (یافت شد: ${h1Count})`)
  const h1Text = decodeAttr(
    html
      .match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]
      ?.replace(/<[^>]+>/g, '')
      .trim() ?? '',
  )

  // canonical و og:url
  const canonical = [...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/gi)].map(
    (match) => match[0].match(/\bhref="([^"]*)"/i)?.[1],
  )
  const ogUrl = getMeta('og:url')
  const robotsMeta = getMeta('robots') ?? ''
  if (is404) {
    if (!/\bnoindex\b/i.test(robotsMeta)) fail(pageRel, 'صفحه ۴۰۴ باید noindex باشد')
    if (canonical.length > 0) fail(pageRel, 'صفحه ۴۰۴ نباید canonical داشته باشد')
    if (ogUrl !== undefined) fail(pageRel, 'صفحه ۴۰۴ نباید og:url داشته باشد')
  } else if (siteUrl) {
    const expectedUrl = siteUrl + pagePath
    if (canonical.length !== 1 || canonical[0] !== expectedUrl) {
      fail(pageRel, `canonical باید دقیقاً ${expectedUrl} باشد`)
    }
    if (ogUrl !== expectedUrl) fail(pageRel, `og:url باید دقیقاً ${expectedUrl} باشد`)
    if (/\bnoindex\b/i.test(robotsMeta)) fail(pageRel, 'صفحه‌های قابل ایندکس نباید noindex باشند')
  } else {
    if (canonical.length > 0) fail(pageRel, 'بدون SITE_URL نباید canonical ساخته شود')
    if (ogUrl !== undefined) fail(pageRel, 'بدون SITE_URL نباید og:url ساخته شود')
  }

  // ── ۳) داده ساختاریافته (JSON-LD) ──
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map(
    (m) => m[1],
  )
  const nodes = []
  for (const block of ldBlocks) {
    jsonLdCount += 1
    let data
    try {
      data = JSON.parse(block)
    } catch {
      fail(pageRel, 'یک بلوک JSON-LD معتبر نیست (خطای JSON)')
      continue
    }
    if (!String(data['@context'] ?? '').includes('schema.org'))
      fail(pageRel, 'JSON-LD باید @context شامل schema.org داشته باشد')
    const graph = Array.isArray(data['@graph']) ? data['@graph'] : [data]
    if (graph.length === 0) fail(pageRel, 'گراف JSON-LD خالی است')
    for (const node of graph) {
      if (!node || typeof node !== 'object') {
        fail(pageRel, 'گره JSON-LD باید شیء باشد')
        continue
      }
      if (!node['@type']) fail(pageRel, 'گره JSON-LD بدون @type وجود دارد')
      if (node['@graph']) continue
      nodes.push(node)
    }
  }
  const findByType = (type) =>
    nodes.find(
      (node) => node['@type'] === type || (Array.isArray(node['@type']) && node['@type'].includes(type)),
    )
  const requireTypes = (types) => {
    for (const type of types) if (!findByType(type)) fail(pageRel, `JSON-LD فاقد نوع ${type} است`)
  }

  if (is404) {
    if (ldBlocks.length > 0) fail(pageRel, 'صفحه ۴۰۴ نباید JSON-LD داشته باشد')
  } else if (pageRel === 'index.html') {
    requireTypes(['Organization', 'WebSite', 'FAQPage'])
  } else if (isHub) {
    requireTypes(
      siteUrl ? ['Organization', 'CollectionPage', 'BreadcrumbList'] : ['Organization', 'CollectionPage'],
    )
    const hubPage = findByType('CollectionPage')
    const items = hubPage?.mainEntity?.itemListElement
    if (!Array.isArray(items) || items.length === 0) fail(pageRel, 'ItemList صفحه راهنماها خالی است')
    const hubLinks = new Set([...html.matchAll(/href="(\/guides\/[^"#?]+\/)"/g)].map((m) => m[1]))
    for (const guideFile of guidePageFiles) {
      const guideUrl = '/' + rel(guideFile).replace(/index\.html$/, '')
      if (!hubLinks.has(guideUrl)) fail(pageRel, `صفحه راهنماها به ${guideUrl} لینک نداده است`)
      if (
        Array.isArray(items) &&
        !items.some((item) => item?.url && item.url.replace(siteUrl, '') === guideUrl)
      ) {
        fail(pageRel, `آیتم ItemList برای ${guideUrl} وجود ندارد`)
      }
    }
  } else if (isGuide) {
    requireTypes(siteUrl ? ['Article', 'BreadcrumbList', 'Organization'] : ['Article', 'Organization'])
    const article = findByType('Article')
    if (article) {
      for (const field of ['headline', 'description', 'author', 'publisher', 'image']) {
        if (!article[field]) fail(pageRel, `Article فاقد ${field} است`)
      }
      if (!isValidDate(article.datePublished)) fail(pageRel, 'Article.datePublished معتبر نیست')
      if (!isValidDate(article.dateModified)) fail(pageRel, 'Article.dateModified معتبر نیست')
      if (article.dateModified < article.datePublished)
        fail(pageRel, 'Article.dateModified نباید قبل از datePublished باشد')
      if (article.headline !== h1Text) fail(pageRel, 'Article.headline با <h1> یکسان نیست')
      const publishedMeta = getMeta('article:published_time')
      const modifiedMeta = getMeta('article:modified_time')
      if (publishedMeta !== article.datePublished)
        fail(pageRel, 'article:published_time با Article.datePublished یکسان نیست')
      if (modifiedMeta !== article.dateModified)
        fail(pageRel, 'article:modified_time با Article.dateModified یکسان نیست')
      // تاریخ انتشار باید در متن قابل مشاهده صفحه هم باشد.
      if (!html.includes(`datetime="${article.datePublished}"`))
        fail(pageRel, 'تاریخ انتشار در متن صفحه نمایش داده نشده است')
    }
    if (getMeta('og:type') !== 'article') fail(pageRel, 'og:type صفحه راهنما باید article باشد')
    if (!isValidDate(getMeta('article:published_time')))
      fail(pageRel, 'متای article:published_time معتبر نیست')
    if (!isValidDate(getMeta('article:modified_time'))) fail(pageRel, 'متای article:modified_time معتبر نیست')
    const authorMeta = getMeta('article:author')
    if (siteUrl) {
      if (authorMeta !== `${siteUrl}/#organization`)
        fail(pageRel, `article:author باید ${siteUrl}/#organization باشد`)
    } else if (authorMeta !== undefined) {
      fail(pageRel, 'بدون SITE_URL نباید article:author ساخته شود')
    }
  }

  // ── ۴) لینک‌ها و فایل‌های داخلی ──
  const refs = [
    ...[...html.matchAll(/<(?:a|link)\b[^>]*\bhref="([^"]+)"/gi)].map((m) => m[1]),
    ...[...html.matchAll(/<(?:img|script|source)\b[^>]*\bsrc="([^"]+)"/gi)].map((m) => m[1]),
    ...[...html.matchAll(/\b(?:srcset|imagesrcset)="([^"]+)"/gi)].flatMap((m) =>
      m[1]
        .split(',')
        .map((part) => part.trim().split(/\s+/)[0])
        .filter(Boolean),
    ),
  ]
  for (const rawRef of refs) {
    const ref = decodeAttr(rawRef).trim()
    if (isExternal(ref)) continue
    if (!ref.startsWith('/')) {
      fail(pageRel, `آدرس نسبی در صفحه راهنما/زیرصفحه پیدا شد: ${ref}`)
      continue
    }
    linkCount += 1
    if (!fileForUrlPath(ref)) fail(pageRel, `لینک/فایل داخلی پیدا نشد: ${ref}`)
  }
}

// ── ۵) sitemap.xml ──
if (siteUrl) {
  if (!existsSync(sitemapPath)) {
    fail('sitemap.xml', 'با وجود SITE_URL باید ساخته شود')
  } else {
    const sitemap = readFileSync(sitemapPath, 'utf8')
    if (!/^<\?xml version="1\.0" encoding="UTF-8"\?>/.test(sitemap))
      fail('sitemap.xml', 'اعلان XML معتبر نیست')
    const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
    const sitemapPaths = new Set()
    for (const url of sitemapUrls) {
      if (!url.startsWith(`${siteUrl}/`)) {
        fail('sitemap.xml', `آدرس خارج از دامنه: ${url}`)
        continue
      }
      const urlPath = url.slice(siteUrl.length)
      sitemapPaths.add(urlPath)
      if (!fileForUrlPath(urlPath)) fail('sitemap.xml', `آدرس بدون صفحه متناظر: ${url}`)
    }
    for (const expected of allPagePaths) {
      if (expected !== '/404.html' && expected !== '/404' && !sitemapPaths.has(expected)) {
        fail('sitemap.xml', `صفحه ${expected} در sitemap نیست`)
      }
    }
    if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`))
      fail('robots.txt', `خط Sitemap: ${siteUrl}/sitemap.xml پیدا نشد`)
  }
} else {
  if (existsSync(sitemapPath))
    fail(
      'sitemap.xml',
      'بدون SITE_URL نباید ساخته شود (بیلد را با SITE_URL اجرا کنید یا فایل اضافه را حذف کنید)',
    )
  if (/^Sitemap:/m.test(robots)) fail('robots.txt', 'بدون SITE_URL نباید خط Sitemap داشته باشد')
}

// ── ۶) llms.txt ──
const llmsPath = path.join(dist, 'llms.txt')
if (existsSync(llmsPath)) {
  const llms = readFileSync(llmsPath, 'utf8')
  if (!llms.startsWith('# ')) fail('llms.txt', 'باید با عنوان # شروع شود')
  const llmsLinks = [...llms.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1].trim())
  if (llmsLinks.length === 0) fail('llms.txt', 'هیچ لینکی ندارد')
  const llmsPaths = new Set()
  for (const link of llmsLinks) {
    if (siteUrl) {
      if (!link.startsWith(`${siteUrl}/`)) {
        fail('llms.txt', `لینک باید با SITE_URL مطلق باشد: ${link}`)
        continue
      }
      llmsPaths.add(link.slice(siteUrl.length))
    } else if (link.startsWith('/')) {
      llmsPaths.add(link)
    } else {
      fail('llms.txt', `لینک نسبی/نامعتبر: ${link}`)
    }
  }
  for (const urlPath of llmsPaths) {
    if (!fileForUrlPath(urlPath)) fail('llms.txt', `لینک به صفحه ناموجود: ${urlPath}`)
  }
  if (!siteUrl) {
    for (const link of llmsLinks) if (!link.startsWith('/')) fail('llms.txt', `لینک باید نسبی باشد: ${link}`)
  }
  for (const pagePath of allPagePaths) {
    if (pagePath !== '/404.html' && !llmsPaths.has(pagePath))
      fail('llms.txt', `صفحه ${pagePath} در llms.txt نیست`)
  }
}

// ── نتیجه ──
if (errors.length > 0) {
  console.error(`✗ بررسی خروجی بیلد ناموفق بود (${errors.length} خطا):`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log(
  `✓ بررسی خروجی بیلد موفق بود: ${htmlFiles.length} صفحه، ${linkCount} لینک/فایل داخلی، ${jsonLdCount} بلوک JSON-LD` +
    `${siteUrl ? ` (دامنه: ${siteUrl})` : ' (بدون SITE_URL؛ حالت نسبی)'}`,
)
