import { Phone, Mail, MapPin } from 'lucide-react'
import { company, primaryPhone } from '../../config/company'
import Button from '../Button/Button'
import Reveal from '../Reveal/Reveal'
import './CTA.css'

/**
 * Closing call to action.
 * variant="full": the editorial closer used on the homepage and About.
 * variant="compact": a single-row enquiry strip for catalogue and utility pages.
 */
export default function CTA({
  title = 'Looking for a Reliable Technology Supply Partner?',
  text = 'Connect with Goldline to discuss your business requirements and product enquiries.',
  variant = 'full',
}) {
  if (variant === 'compact') {
    return (
      <section className="cta-strip" aria-labelledby="cta-title">
        <div className="container cta-strip__inner">
          <div className="cta-strip__copy">
            <h2 id="cta-title" className="cta-strip__title">{title}</h2>
            <p className="cta-strip__text">{text}</p>
          </div>
          <div className="cta-strip__actions">
            <Button to="/contact#enquiry">Send an enquiry</Button>
            <a href={primaryPhone.href} className="cta-strip__phone">
              <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
              <span className="num">{primaryPhone.display}</span>
            </a>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container">
        <Reveal className="cta__grid">
          <div className="cta__main">
            <h2 id="cta-title" className="cta__title">{title}</h2>
            <p className="cta__text">{text}</p>
            <div className="cta__actions">
              <Button to="/contact#enquiry" size="lg">Get in Touch</Button>
              <Button to="/products" variant="secondary" size="lg" arrow={false}>Browse products</Button>
            </div>
          </div>
          <dl className="cta__facts">
            <div>
              <dt><Phone size={16} strokeWidth={1.75} aria-hidden="true" /> Call</dt>
              <dd><a href={primaryPhone.href} className="num">{primaryPhone.display}</a></dd>
            </div>
            <div>
              <dt><Mail size={16} strokeWidth={1.75} aria-hidden="true" /> Email</dt>
              <dd><a href={`mailto:${company.enquiryEmail}`}>{company.enquiryEmail}</a></dd>
            </div>
            <div>
              <dt><MapPin size={16} strokeWidth={1.75} aria-hidden="true" /> Visit</dt>
              <dd>Tardeo, Mumbai Central</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
