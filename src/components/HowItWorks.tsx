import { siteContent } from '../content/site'
import { toPersianDigits } from '../utils/digits'
import { icons } from './Icons'

export function HowItWorks() {
  const { howItWorks } = siteContent

  return (
    <section id={howItWorks.id} className="section how">
      <div className="container">
        <header className="section__header" data-reveal>
          <span className="section__index" aria-hidden="true">
            {howItWorks.index}
          </span>
          <h2 className="section__title">{howItWorks.title}</h2>
          <p className="section__description">{howItWorks.description}</p>
        </header>
        <ol className="steps">
          {howItWorks.steps.map((step, index) => {
            const StepIcon = icons[step.icon]

            return (
              <li key={step.title} className="step" data-reveal>
                <span className="step__marker">
                  <span className="step__icon" aria-hidden="true">
                    <StepIcon />
                  </span>
                  <span className="step__number" aria-hidden="true">
                    {toPersianDigits(index + 1)}
                  </span>
                </span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__description">{step.description}</p>
              </li>
            )
          })}
        </ol>
        {howItWorks.note && <p className="section__note">{howItWorks.note}</p>}
      </div>
    </section>
  )
}
