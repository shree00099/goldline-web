import { useState } from 'react'
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react'
import Seo from '../../components/Seo/Seo'
import PageHeader from '../../components/PageHeader/PageHeader'
import { company, publicEmails } from '../../config/company'
import EnquiryForm from './EnquiryForm'
import './Contact.css'

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.mapsQuery)}`
const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(company.address.mapsQuery)}&output=embed`

/** The map loads only when asked, which keeps the page fast and avoids third-party cookies by default. */
function MapPanel() {
  const [show, setShow] = useState(false)
  return (
    <div className="cmap">
      {show ? (
        <iframe
          title={`Map showing ${company.legalName}, ${company.address.mapsQuery}`}
          src={mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="cmap__frame"
        />
      ) : (
        <div className="cmap__placeholder">
          <MapPin size={26} strokeWidth={1.5} aria-hidden="true" />
          <p>Tardeo, Mumbai Central (West)</p>
          <div className="cmap__actions">
            <button type="button" className="cmap__btn" onClick={() => setShow(true)}>Show map</button>
            <a className="cmap__btn cmap__btn--ghost" href={mapsLink} target="_blank" rel="noopener noreferrer">
              Open in Google Maps <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
          <p className="cmap__note">Loading the map connects to Google.</p>
        </div>
      )}
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        path="/contact"
        description={`Contact Goldline I Tech Solutions at ${company.address.lines.join(', ')}. Call ${company.phones[0].display} or send a product enquiry.`}
      />
      <PageHeader
        crumbs={[{ label: 'Contact' }]}
        title="Let’s talk about your requirements."
        lede="Speak to our team directly, or send an enquiry and we’ll come back to you with availability and next steps."
      />

      <section className="section contact" aria-label="Contact details and enquiry form">
        <div className="container contact__grid">
          <div className="contact__info">
            <div className="cblock">
              <h2 className="cblock__title"><MapPin size={18} strokeWidth={1.75} aria-hidden="true" /> Office</h2>
              <address className="cblock__address">
                <strong>{company.legalName}</strong><br />
                {company.address.lines.map((l) => <span key={l}>{l}<br /></span>)}
              </address>
            </div>

            <div className="cblock">
              <h2 className="cblock__title"><Phone size={18} strokeWidth={1.75} aria-hidden="true" /> Phone</h2>
              <ul className="cblock__list">
                {company.phones.map((p) => (
                  <li key={p.id}>
                    <span className="cblock__label">{p.label}</span>
                    <a href={p.href} className="cblock__value num">{p.display}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cblock">
              <h2 className="cblock__title"><Mail size={18} strokeWidth={1.75} aria-hidden="true" /> Email</h2>
              <ul className="cblock__list">
                {publicEmails.map((e) => (
                  <li key={e.id}>
                    <span className="cblock__label">{e.label}</span>
                    <a href={`mailto:${e.address}`} className="cblock__value">{e.address}</a>
                  </li>
                ))}
              </ul>
            </div>

            <MapPanel />
          </div>

          <div className="contact__form" id="enquiry">
            <h2 className="contact__form-title">Send an enquiry</h2>
            <p className="contact__form-intro">
              Share as much detail as you can: products, quantities, timelines. It helps us respond with something useful.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}
