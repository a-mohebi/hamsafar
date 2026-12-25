import { guidePath, guideReadingMinutes, guides } from '../content/guides'
import { siteContent } from '../content/site'
import { toPersianDigits } from '../utils/digits'
import { ArrowLeftIcon } from './Icons'

// صفحه فهرست راهنماها (/guides/): لینک داخلی به همه راهنماها و هدف مسیر صفحه (breadcrumb)
export function GuidesPage() {
  const { guidesSection } = siteContent

  return (
    <div className="guide guides-hub">
      <div className="container guide__inner">
        <nav className="guide__breadcrumb" aria-label="مسیر صفحه">
          <ol>
            <li>
              <a href="/">{siteContent.brand.name}</a>
            </li>
            <li aria-current="page">{guidesSection.title}</li>
          </ol>
        </nav>

        <header className="guide__header">
          <h1 className="guide__title">{guidesSection.title}</h1>
          <p className="guide__lead">{guidesSection.description}</p>
        </header>

        <ul className="guides-grid">
          {guides.map((guide) => (
            <li key={guide.slug} className="guide-card">
              <a href={guidePath(guide.slug)}>
                <h2 className="guide-card__title">{guide.title}</h2>
                <p className="guide-card__text">{guide.description}</p>
                <span className="guide-card__more">
                  خواندن راهنما ({toPersianDigits(guideReadingMinutes(guide))} دقیقه)
                  <ArrowLeftIcon className="button__icon" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <aside className="guide__cta">
          <p>{siteContent.closing.paragraphs[0]}</p>
          <a className="button button--primary" href="/#features">
            آشنایی با قابلیت‌های همسفر
            <ArrowLeftIcon className="button__icon" />
          </a>
        </aside>
      </div>
    </div>
  )
}
