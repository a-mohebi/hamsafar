import { guidePath, guides } from '../content/guides'
import { siteContent } from '../content/site'
import { ArrowUpIcon, LogoMarkIcon } from './Icons'

/** base: روی صفحات راهنما '/' است تا لینک‌های بخش‌ها به صفحه اصلی برگردند. */
export function Footer({ base = '' }: { base?: string }) {
  const { brand, footer } = siteContent

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <a className="brand" href={base ? '/' : '#top'}>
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
          <nav className="footer__nav" aria-label="ناوبری پانویس">
            <ul className="footer__links">
              {footer.links.map((link) => (
                <li key={link.href}>
                  <a href={`${base}${link.href}`}>{link.label}</a>
                </li>
              ))}
            </ul>
            {guides.length > 0 && (
              <>
                <a className="footer__heading" href="/guides/">
                  راهنمای سفر
                </a>
                <ul className="footer__links">
                  {guides.map((guide) => (
                    <li key={guide.slug}>
                      <a href={guidePath(guide.slug)}>{guide.shortTitle}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </nav>
          <a className="footer__top" href="#top">
            بازگشت به بالای صفحه
            <ArrowUpIcon className="footer__top-icon" />
          </a>
        </div>
        <div className="footer__base">
          {footer.social.length > 0 && (
            <ul className="footer__social" aria-label="شبکه‌های اجتماعی و تماس">
              {footer.social.map((link) => {
                // فقط لینک‌های وب در تب جدید باز می‌شوند؛ mailto: و tel: در همان تب می‌مانند.
                const external = /^https?:\/\//.test(link.href)
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          )}
          <p className="footer__copyright">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
