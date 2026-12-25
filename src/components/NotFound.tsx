import { guidePath, guides } from '../content/guides'
import { ArrowLeftIcon } from './Icons'

// صفحه ۴۰۴: به‌جای نمایش صفحه اصلی روی آدرس اشتباه، کاربر را به صفحه‌های اصلی سایت برمی‌گرداند.
export function NotFound() {
  return (
    <div className="guide guides-hub">
      <div className="container guide__inner">
        <header className="guide__header">
          <h1 className="guide__title">صفحه پیدا نشد</h1>
          <p className="guide__lead">
            آدرسی که باز کرده‌اید وجود ندارد یا جابه‌جا شده است. از یکی از صفحه‌های زیر ادامه دهید.
          </p>
        </header>

        <ul className="guides-grid">
          {guides.map((guide) => (
            <li key={guide.slug} className="guide-card">
              <a href={guidePath(guide.slug)}>
                <h2 className="guide-card__title">{guide.title}</h2>
                <p className="guide-card__text">{guide.description}</p>
              </a>
            </li>
          ))}
        </ul>

        <aside className="guide__cta">
          <a className="button button--primary" href="/">
            بازگشت به صفحه اصلی
            <ArrowLeftIcon className="button__icon" />
          </a>
          <a className="button button--secondary" href="/guides/">
            همه راهنماهای سفر
          </a>
        </aside>
      </div>
    </div>
  )
}
