import { siteContent } from '../content/site'
import { ArrowLeftIcon, CompassIcon, MapPinIcon, icons } from './Icons'

export function Hero() {
  const { hero } = siteContent
  const [lead, ...supporting] = hero.paragraphs
  const highlight = hero.titleHighlight
  const [titleBefore, titleAfter] = highlight ? hero.title.split(highlight) : [hero.title, '']

  return (
    <section className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="hero__glow hero__glow--azure" />
        <span className="hero__glow hero__glow--gold" />
        <span className="hero__dots" />
      </div>
      <div className={`container hero__inner${hero.image ? ' hero__inner--with-media' : ''}`}>
        <div className="hero__content">
          <p className="hero__slogan">
            <span className="hero__slogan-dot" aria-hidden="true" />
            {hero.slogan}
          </p>
          <h1 className="hero__title">
            {highlight ? (
              <>
                {titleBefore}
                <span className="hero__accent">{highlight}</span>
                {titleAfter}
              </>
            ) : (
              hero.title
            )}
          </h1>
          {lead && <p className="hero__lead">{lead}</p>}
          {supporting.map((paragraph) => (
            <p key={paragraph} className="hero__text">
              {paragraph}
            </p>
          ))}
          <div className="hero__actions">
            {hero.actions.map((action) => (
              <a key={action.label} className={`button button--${action.variant}`} href={action.href}>
                {action.label}
                {action.variant === 'primary' && <ArrowLeftIcon className="button__icon" />}
              </a>
            ))}
          </div>
          <ul className="hero__meta">
            {hero.highlights.map((highlightItem) => {
              const HighlightIcon = icons[highlightItem.icon]
              return (
                <li key={highlightItem.label}>
                  <span className="hero__meta-icon" aria-hidden="true">
                    <HighlightIcon />
                  </span>
                  {highlightItem.label}
                </li>
              )
            })}
          </ul>
        </div>
        {hero.image && (
          <div className="hero__media">
            <span className="hero__stamp hero__stamp--compass" aria-hidden="true">
              <CompassIcon />
            </span>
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
            <span className="hero__stamp hero__stamp--pin" aria-hidden="true">
              <MapPinIcon />
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
