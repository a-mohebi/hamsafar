import { guidePath, guideReadingMinutes, guides } from '../content/guides'
import { siteContent } from '../content/site'
import { toPersianDigits } from '../utils/digits'
import { ArrowLeftIcon } from './Icons'

// فهرست راهنماها در صفحه اصلی: لینک داخلی به صفحات راهنما برای سئو و کاربر
export function Guides() {
  const { guidesSection } = siteContent
  if (guides.length === 0) return null

  return (
    <section id={guidesSection.id} className="section guides-section">
      <div className="container">
        <header className="section__header" data-reveal>
          <span className="section__index" aria-hidden="true">
            {guidesSection.index}
          </span>
          <h2 className="section__title">{guidesSection.title}</h2>
          <p className="section__description">{guidesSection.description}</p>
        </header>
        <ul className="guides-grid">
          {guides.map((guide) => (
            <li key={guide.slug} className="guide-card" data-reveal>
              <a href={guidePath(guide.slug)}>
                <h3 className="guide-card__title">{guide.title}</h3>
                <p className="guide-card__text">{guide.description}</p>
                <span className="guide-card__more">
                  خواندن راهنما ({toPersianDigits(guideReadingMinutes(guide))} دقیقه)
                  <ArrowLeftIcon className="button__icon" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a className="guides-section__all" href="/guides/">
          مشاهده همه راهنماهای سفر
          <ArrowLeftIcon className="button__icon" />
        </a>
      </div>
    </section>
  )
}
