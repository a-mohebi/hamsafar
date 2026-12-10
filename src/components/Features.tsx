import { siteContent } from '../content/site'
import { icons } from './Icons'

export function Features() {
  const { features } = siteContent

  return (
    <section id={features.id} className="section section--muted">
      <div className="container">
        <header className="section__header">
          <h2 className="section__title">{features.title}</h2>
          <p className="section__description">{features.description}</p>
        </header>
        <ul className="cards">
          {features.items.map((item) => {
            const ItemIcon = icons[item.icon]
            return (
              <li key={item.title} className="card feature">
                <span className="icon-badge">
                  <ItemIcon />
                </span>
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
