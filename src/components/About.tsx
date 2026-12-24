import { siteContent } from '../content/site'
import { toPersianDigits } from '../utils/digits'
import { CheckIcon, CompassIcon, RouteIcon, icons } from './Icons'

export function About() {
  const { about, benefits } = siteContent

  return (
    <section id={about.id} className="section about">
      <div className="container">
        <header className="section__header" data-reveal>
          <span className="section__index" aria-hidden="true">
            {about.index}
          </span>
          <h2 className="section__title">{about.title}</h2>
        </header>
        <div className={`about__intro${about.image ? ' about__intro--with-media' : ''}`}>
          <div className="about__body" data-reveal>
            <span className="about__rule" aria-hidden="true" />
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {about.image && (
            <figure className="about__figure" data-reveal>
              <img
                className="about__media"
                src={about.image.src}
                alt={about.image.alt}
                width={about.image.width}
                height={about.image.height}
                loading="lazy"
                decoding="async"
              />
              <span className="about__stamp" aria-hidden="true">
                <CompassIcon />
              </span>
            </figure>
          )}
        </div>
        <ol className="pillars">
          {about.pillars.map((pillar, index) => {
            const PillarIcon = icons[pillar.icon]
            return (
              <li key={pillar.title} className="pillar" data-reveal>
                <div className="pillar__head">
                  <span className="pillar__icon" aria-hidden="true">
                    <PillarIcon />
                  </span>
                  <span className="pillar__number" aria-hidden="true">
                    {toPersianDigits(index + 1).padStart(2, '۰')}
                  </span>
                </div>
                <h3 className="pillar__title">{pillar.title}</h3>
                <p>{pillar.description}</p>
              </li>
            )
          })}
        </ol>
        <div id={benefits.id} className="benefits-panel" data-reveal>
          <RouteIcon className="benefits-panel__route" />
          <header className="benefits-panel__header">
            <h3 className="benefits-panel__title">{benefits.title}</h3>
            <p className="benefits-panel__description">{benefits.description}</p>
          </header>
          <ul className="benefits">
            {benefits.items.map((item) => (
              <li key={item.title} className="benefit">
                <span className="benefit__icon" aria-hidden="true">
                  <CheckIcon />
                </span>
                <div>
                  <h4 className="benefit__title">{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
