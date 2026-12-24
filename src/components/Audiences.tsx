import { siteContent } from '../content/site'
import { toPersianDigits } from '../utils/digits'
import { icons } from './Icons'

export function Audiences() {
  const { audiences } = siteContent

  return (
    <section id={audiences.id} className="section section--ice">
      <div className="container">
        <header className="section__header" data-reveal>
          <span className="section__index" aria-hidden="true">
            {audiences.index}
          </span>
          <h2 className="section__title">{audiences.title}</h2>
          <p className="section__description">{audiences.description}</p>
        </header>
        <ul className="cards cards--four audiences">
          {audiences.items.map((item, index) => {
            const ItemIcon = icons[item.icon]
            return (
              <li key={item.title} className="card audience" data-reveal>
                <div className="audience__head">
                  <span className="audience__icon" aria-hidden="true">
                    <ItemIcon />
                  </span>
                  <span className="audience__index" aria-hidden="true">
                    {toPersianDigits(index + 1).padStart(2, '۰')}
                  </span>
                </div>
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
