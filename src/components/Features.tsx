import { siteContent } from '../content/site'
import { toPersianDigits } from '../utils/digits'
import { icons } from './Icons'

export function Features() {
  const { features } = siteContent

  return (
    <section id={features.id} className="section section--muted">
      <div className="container">
        <header className="section__header" data-reveal>
          <span className="section__index" aria-hidden="true">۰۲</span>
          <h2 className="section__title">{features.title}</h2>
          <p className="section__description">{features.description}</p>
        </header>
        <ul className="cards">
          {features.items.map((item, index) => {
            const ItemIcon = icons[item.icon]
            return (
              <li key={item.title} className="card feature" data-reveal>
                <div className="feature__head">
                  <span className="icon-badge">
                    <ItemIcon />
                  </span>
                  <span className="feature__index" aria-hidden="true">
                    {toPersianDigits(index + 1).padStart(2, '۰')}
                  </span>
                </div>
                <h3 className="card__title">{item.title}</h3>
                <p className="card__description">{item.description}</p>
                <ul className="feature__points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {item.note && <p className="feature__note">{item.note}</p>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
