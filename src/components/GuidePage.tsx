import type { Guide } from '../content/guides'
import { guidePath, guideReadingMinutes, guides } from '../content/guides'
import { siteContent } from '../content/site'
import { toPersianDigits } from '../utils/digits'
import { ArrowLeftIcon } from './Icons'

const dateFormatter = new Intl.DateTimeFormat('fa-IR', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  // تاریخ‌ها فقط تاریخ هستند (YYYY-MM-DD)؛ UTC باعث می‌شود خروجی سرور و مرورگر یکی باشد.
  timeZone: 'UTC',
})
const formatDate = (iso: string) => dateFormatter.format(new Date(iso))

export function GuidePage({ guide }: { guide: Guide }) {
  const related = guides.filter((item) => item.slug !== guide.slug)

  return (
    <article className="guide">
      <div className="container guide__inner">
        <nav className="guide__breadcrumb" aria-label="مسیر صفحه">
          <ol>
            <li>
              <a href="/">{siteContent.brand.name}</a>
            </li>
            <li>
              <a href="/guides/">راهنمای سفر</a>
            </li>
            <li aria-current="page">{guide.shortTitle}</li>
          </ol>
        </nav>

        <header className="guide__header">
          <h1 className="guide__title">{guide.title}</h1>
          <p className="guide__meta">
            <time dateTime={guide.published}>انتشار: {formatDate(guide.published)}</time>
            {guide.updated !== guide.published && (
              <>
                {'، '}
                <time dateTime={guide.updated}>به‌روزرسانی: {formatDate(guide.updated)}</time>
              </>
            )}
            {'، '}
            {toPersianDigits(guideReadingMinutes(guide))} دقیقه مطالعه
          </p>
        </header>

        <div className="guide__body">
          {guide.intro.map((paragraph) => (
            <p key={paragraph} className="guide__lead">
              {paragraph}
            </p>
          ))}

          {guide.sections.map((section) => {
            const List = section.ordered ? 'ol' : 'ul'
            return (
              <section key={section.heading} className="guide__section">
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list && (
                  <List>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </List>
                )}
              </section>
            )
          })}

          <aside className="guide__cta">
            <p>{guide.closing}</p>
            <a className="button button--primary" href="/#features">
              آشنایی با قابلیت‌های همسفر
              <ArrowLeftIcon className="button__icon" />
            </a>
          </aside>
        </div>

        {related.length > 0 && (
          <nav className="guide__related" aria-label="راهنماهای دیگر">
            <h2>راهنماهای دیگر</h2>
            <ul>
              {related.map((item) => (
                <li key={item.slug}>
                  <a href={guidePath(item.slug)}>{item.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </article>
  )
}
