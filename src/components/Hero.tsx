import { siteContent } from '../content/site'

export function Hero() {
  const { hero } = siteContent

  return (
    <section className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="hero__glow hero__glow--azure" />
        <span className="hero__glow hero__glow--gold" />
        <span className="hero__grid" />
      </div>
      <div className={`container hero__inner${hero.image ? ' hero__inner--with-media' : ''}`}>
        <div className="hero__content">
          <p className="hero__slogan">{hero.slogan}</p>
          <h1 className="hero__title">{hero.title}</h1>
          {hero.paragraphs.map((paragraph) => (
            <p key={paragraph} className="hero__text">
              {paragraph}
            </p>
          ))}
          <div className="hero__actions">
            {hero.actions.map((action) => (
              <a key={action.label} className={`button button--${action.variant}`} href={action.href}>
                {action.label}
              </a>
            ))}
          </div>
          <ul className="hero__meta">
            {hero.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
        {hero.image && (
          <div className="hero__media">
            <picture>
              {hero.image.mobile && (
                <source
                  media="(max-width: 640px)"
                  srcSet={hero.image.mobile.src}
                  width={hero.image.mobile.width}
                  height={hero.image.mobile.height}
                />
              )}
              <img
                src={hero.image.src}
                alt={hero.image.alt}
                width={hero.image.width}
                height={hero.image.height}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
        )}
      </div>
    </section>
  )
}
