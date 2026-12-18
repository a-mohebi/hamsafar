import { siteContent } from '../content/site'
import { icons } from './Icons'

export function Audiences() {
  const { audiences } = siteContent

  return (
    <section id={audiences.id} className="section section--muted">
      <div className="container">
        <header className="section__header" data-reveal>
          <span className="section__index" aria-hidden="true">۰۴</span>
          <h2 className="section__title">{audiences.title}</h2>
          <p className="section__description">{audiences.description}</p>
        </header>
        <ul className="cards cards--four">
          {audiences.items.map((item) => {
            const ItemIcon = icons[item.icon]
            return (
              <li key={item.title} className="card" data-reveal>
                <span className="icon-badge">
                  <ItemIcon />
                </span>
                <h3 className="card__title">{item.title}</h3>
                <p className="card__description">{item.description}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
