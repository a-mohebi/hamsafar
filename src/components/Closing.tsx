import { siteContent } from '../content/site'

export function Closing() {
  const { closing } = siteContent

  return (
    <section className="section closing">
      <div className={`container closing__inner${closing.image ? ' closing__inner--with-media' : ''}`}>
        <div className="closing__content" data-reveal>
          <span className="closing__accent" aria-hidden="true" />
          <h2 className="closing__title">{closing.title}</h2>
          {closing.paragraphs.map((paragraph) => (
            <p key={paragraph} className="closing__text">
              {paragraph}
            </p>
          ))}
        </div>
        {closing.image && (
          <img
            className="closing__media"
            src={closing.image.src}
            alt={closing.image.alt}
            width={closing.image.width}
            height={closing.image.height}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
    </section>
  )
}
