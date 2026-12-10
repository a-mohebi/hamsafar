import { siteContent } from '../content/site'
import { CheckIcon } from './Icons'

export function Benefits() {
  const { benefits } = siteContent

  return (
    <section id={benefits.id} className="section">
      <div className="container">
        <header className="section__header">
          <h2 className="section__title">{benefits.title}</h2>
          <p className="section__description">{benefits.description}</p>
        </header>
        <ul className="benefits">
          {benefits.items.map((item) => (
            <li key={item.title} className="benefit">
              <span className="benefit__icon">
                <CheckIcon />
              </span>
              <div>
                <h3 className="benefit__title">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="section__note">{benefits.note}</p>
      </div>
    </section>
  )
}
