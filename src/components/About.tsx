import { siteContent } from '../content/site'
import { toPersianDigits } from '../utils/digits'

export function About() {
  const { about } = siteContent

  return (
    <section id={about.id} className="section">
      <div className="container">
        <header className="section__header" data-reveal>
          <span className="section__index" aria-hidden="true">۰۱</span>
          <h2 className="section__title">{about.title}</h2>
        </header>
        <div className={`about__intro${about.image ? ' about__intro--with-media' : ''}`}>
          <div className="about__body">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {about.image && (
            <img
              className="about__media"
              src={about.image.src}
              alt={about.image.alt}
              width={about.image.width}
              height={about.image.height}
              loading="lazy"
              decoding="async"
            />
          )}
        </div>
        <ol className="pillars">
          {about.pillars.map((pillar, index) => (
            <li key={pillar.title} className="pillar" data-reveal>
              <span className="pillar__number" aria-hidden="true">
                {toPersianDigits(index + 1)}
              </span>
              <h3 className="pillar__title">{pillar.title}</h3>
              <p>{pillar.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
