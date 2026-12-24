import { siteContent } from '../content/site'
import { BellIcon } from './Icons'

export function Closing() {
  const { closing } = siteContent
  const { action } = closing

  return (
    <section className="section closing">
      <div className="container">
        <div className="closing__panel">
          <div className={`closing__inner${closing.image ? ' closing__inner--with-media' : ''}`}>
            <div className="closing__content" data-reveal>
              <span className="closing__accent" aria-hidden="true" />
              <h2 className="closing__title">{closing.title}</h2>
              {closing.paragraphs.map((paragraph) => (
                <p key={paragraph} className="closing__text">
                  {paragraph}
                </p>
              ))}
              <div className="closing__actions">
                {action.href ? (
                  <a className="button button--gold closing__action" href={action.href}>
                    <BellIcon className="button__icon" />
                    {action.label}
                  </a>
                ) : (
                  <>
                    <button
                      type="button"
                      className="button button--gold closing__action"
                      disabled
                      aria-describedby="closing-action-note"
                    >
                      <BellIcon className="button__icon" />
                      {action.label}
                    </button>
                    <p id="closing-action-note" className="closing__action-note">
                      {action.note}
                    </p>
                  </>
                )}
              </div>
            </div>
            {closing.image && (
              <figure className="closing__figure" data-reveal>
                <img
                  className="closing__media"
                  src={closing.image.src}
                  alt={closing.image.alt}
                  width={closing.image.width}
                  height={closing.image.height}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
