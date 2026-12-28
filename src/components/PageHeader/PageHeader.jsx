import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import './PageHeader.css'

/**
 * Opening block for internal pages.
 * - Without `media`: editorial split, with the H1 on the left and the lede on the right.
 * - With `media`: copy on the left, a framed visual on the right.
 * - `meta`: an optional facts ledger ([{ value, label }]) closing the header.
 */
export default function PageHeader({ crumbs = [], title, lede, children, media, meta }) {
  return (
    <header className={`ph ${media ? 'ph--media' : ''}`}>
      <div className="container">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="ph__crumbs">
            <ol>
              <li><Link to="/">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.label}>
                  <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
                  {c.to && i < crumbs.length - 1 ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="ph__grid">
          <div className="ph__copy">
            <h1 className="ph__title">{title}</h1>
            {media && lede && <p className="ph__lede">{lede}</p>}
            {media && children}
          </div>
          {!media && (lede || children) && (
            <div className="ph__side">
              {lede && <p className="ph__lede">{lede}</p>}
              {children}
            </div>
          )}
          {media && <div className="ph__media">{media}</div>}
        </div>
        {meta?.length > 0 && (
          <dl className="ph__meta">
            {meta.map((m) => (
              <div key={m.label} className={`ph__meta-item ${m.wide ? 'ph__meta-item--wide' : ''}`}>
                <dt>{m.label}</dt>
                <dd className="num">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </header>
  )
}
