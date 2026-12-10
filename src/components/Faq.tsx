import { siteContent } from '../content/site'
import { ChevronIcon } from './Icons'

export function Faq() {
  const { faq } = siteContent

  return (
    <section id={faq.id} className="section section--muted">
      <div className="container">
        <header className="section__header">
          <h2 className="section__title">{faq.title}</h2>
        </header>
        <div className="faq">
          {faq.items.map((item) => (
            <details key={item.question} className="faq__item">
              <summary className="faq__question">
                {item.question}
                <ChevronIcon className="faq__chevron" />
              </summary>
              <p className="faq__answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
