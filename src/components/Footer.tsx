import { siteContent } from '../content/site'
import { LogoMarkIcon } from './Icons'

export function Footer() {
  const { brand, footer } = siteContent

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <a className="brand" href="#top">
              {brand.logo ? (
                <img className="brand__logo" src={brand.logo.src} alt="" />
              ) : (
                <span className="brand__mark" aria-hidden="true">
                  <LogoMarkIcon />
                </span>
              )}
              <span className="brand__name">{brand.name}</span>
            </a>
            <p className="footer__slogan">{brand.slogan}</p>
          </div>
          <ul className="footer__links">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer__copyright">{footer.copyright}</p>
      </div>
    </footer>
  )
}
