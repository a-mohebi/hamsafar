import { siteContent } from '../content/site'
import { PlusIcon } from './Icons'

export function Faq() {
  const { faq } = siteContent

  return (
    <section id={faq.id} className="section faq-section">
      <div className="container faq__layout">
        <header className="section__header faq__header" data-reveal>
          <span className="section__index" aria-hidden="true">
            {faq.index}
          </span>
          <h2 className="section__title">{faq.title}</h2>
        </header>
        <div className="faq">
          {faq.items.map((item) => (
            <details key={item.question} className="faq__item" data-reveal>
              <summary className="faq__question">
                <span>{item.question}</span>
                <PlusIcon className="faq__icon" />
              </summary>
              <p className="faq__answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
