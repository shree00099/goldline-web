import { Link } from 'react-router-dom'
import { company, publicEmails, currentYear } from '../../config/company'
import { categories } from '../../data/categories'
import './Footer.css'

const companyLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/why-goldline', label: 'Why Goldline' },
  { to: '/brands', label: 'Brands' },
  { to: '/products', label: 'Product catalogue' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const social = company.social.filter((s) => s.enabled)
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" aria-label={`${company.legalName}, home`}>
              <img src="/images/brand/goldline-logo-light.png" alt="Goldline" width="298" height="75" className="footer__logo" loading="lazy" />
            </Link>
            <p className="footer__about">
              A Mumbai-based distributor of genuine IT products since {company.founded}, supplying businesses with
              computers, printers, storage, mobile devices and original consumables from the brands they rely on.
            </p>
            <p className="footer__pledge">Originals only. No compatibles, refills or refurbished products.</p>
          </div>

          <nav className="footer__col" aria-label="Company">
            <h2 className="footer__heading">Company</h2>
            <ul>
              {companyLinks.map((l) => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Products">
            <h2 className="footer__heading">Products</h2>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}><Link to={`/products/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="footer__col footer__contact">
            <h2 className="footer__heading">Contact</h2>
            <address>
              {company.address.lines.map((l) => (
                <span key={l}>{l}<br /></span>
              ))}
            </address>
            <ul className="footer__lines">
              {company.phones.map((p) => (
                <li key={p.id}>
                  <span className="footer__label">{p.label}</span>
                  <a href={p.href} className="num">{p.display}</a>
                </li>
              ))}
              {publicEmails.map((e) => (
                <li key={e.id}>
                  <span className="footer__label">{e.label}</span>
                  <a href={`mailto:${e.address}`}>{e.address}</a>
                </li>
              ))}
            </ul>
            {social.length > 0 && (
              <ul className="footer__social">
                {social.map((s) => (
                  <li key={s.id}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {currentYear} {company.legalName}. All rights reserved.</p>
          <p>Established {company.founded} · {company.city}, India</p>
          <p className="footer__tm">Product names and logos are trademarks of their respective owners.</p>
        </div>
      </div>
    </footer>
  )
}
