import { siteContent } from '../content/site'
import { CheckIcon, RouteIcon } from './Icons'

export function Benefits() {
  const { benefits } = siteContent

  return (
    <section id={benefits.id} className="section section--ink benefits-section">
      <RouteIcon className="benefits-section__route" />
      <div className="container">
        <header className="section__header" data-reveal>
          <span className="section__index" aria-hidden="true">{benefits.index}</span>
          <h2 className="section__title">{benefits.title}</h2>
          <p className="section__description">{benefits.description}</p>
        </header>
        <ul className="benefits">
          {benefits.items.map((item) => (
            <li key={item.title} className="benefit" data-reveal>
              <span className="benefit__icon" aria-hidden="true">
                <CheckIcon />
              </span>
              <div>
                <h3 className="benefit__title">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
        {benefits.note && <p className="section__note">{benefits.note}</p>}
      </div>
    </section>
  )
}
