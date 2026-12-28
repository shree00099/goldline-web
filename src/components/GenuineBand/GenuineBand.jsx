import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { company } from '../../config/company'
import { useReveal } from '../../lib/useReveal'
import './GenuineBand.css'

const excluded = [
  { word: 'Compatibles', note: 'Third-party cartridges and copies' },
  { word: 'Refills', note: 'Refilled ink and toner' },
  { word: 'Refurbished', note: 'Reconditioned hardware' },
]

/** The brand's signature commitment: originals only. */
export default function GenuineBand({ link = true, title = 'Only Original. Always Genuine.', id }) {
  const listRef = useReveal({ threshold: 0.35 })
  return (
    <section className="genuine" aria-labelledby={id || 'genuine-title'}>
      <div className="container genuine__grid">
        <div className="genuine__copy">
          <p className="index genuine__index"><b>✓</b><span>Our standard since {company.founded}</span></p>
          <h2 id={id || 'genuine-title'} className="genuine__title">{title}</h2>
          <p className="genuine__text">
            Goldline deals only in original products. We don’t supply compatibles, we don’t refill
            cartridges and we don’t sell refurbished hardware. Quality assurance on everything we
            supply is backed by Goldline and by the original manufacturer.
          </p>
          {link && (
            <Link to="/why-goldline#originals" className="genuine__link">
              Why originals matter for your business <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="genuine__ledger reveal" ref={listRef}>
          <p className="genuine__ledger-head">What you won’t find in our warehouses</p>
          <ul>
            {excluded.map((x, i) => (
              <li key={x.word} className="genuine__row" style={{ '--i': i }}>
                <span className="genuine__word"><s>{x.word}</s></span>
                <span className="genuine__note">{x.note}</span>
              </li>
            ))}
            <li className="genuine__row genuine__row--yes" style={{ '--i': 3 }}>
              <span className="genuine__word genuine__word--yes">
                <Check size={26} strokeWidth={2} aria-hidden="true" /> Originals
              </span>
              <span className="genuine__note">Manufacturer-backed, every time</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
