import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail } from 'lucide-react'
import Seo from '../../components/Seo/Seo'
import PageHeader from '../../components/PageHeader/PageHeader'
import Reveal from '../../components/Reveal/Reveal'
import { BrandMark } from '../../components/BrandStrip/BrandStrip'
import CTA from '../../components/CTA/CTA'
import { company, primaryPhone } from '../../config/company'
import { authorisedBrands } from '../../data/brands'
import './WhyGoldline.css'

const sections = [
  { id: 'originals', label: 'Original products' },
  { id: 'experience', label: 'Distribution experience' },
  { id: 'manufacturers', label: 'Manufacturer relationships' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'quality', label: 'Quality assurance' },
  { id: 'transparency', label: 'Transparent practices' },
  { id: 'support', label: 'Customer support' },
]

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

const ids = sections.map((s) => s.id)

function Block({ id, n, title, lede, children, aside }) {
  return (
    <section id={id} className="wblock" aria-labelledby={`${id}-title`}>
      <Reveal className="wblock__main">
        <p className="index"><b>{n}</b><span>{sections.find((s) => s.id === id).label}</span></p>
        <h2 id={`${id}-title`} className="wblock__title">{title}</h2>
        {lede && <p className="lede wblock__lede">{lede}</p>}
        <div className="wblock__body">{children}</div>
      </Reveal>
      {aside && <Reveal className="wblock__aside" delay={120}>{aside}</Reveal>}
    </section>
  )
}

export default function WhyGoldline() {
  const active = useActiveSection(ids)
  return (
    <>
      <Seo
        title="Why Goldline"
        path="/why-goldline"
        description="Why businesses choose Goldline as their IT distribution partner: original products only, three decades of experience, authorised manufacturer relationships and ready stock."
      />
      <PageHeader
        crumbs={[{ label: 'Why Goldline' }]}
        title="Why should a business choose Goldline?"
        lede="Choosing a technology supplier is a decision you live with for years. These are the reasons our clients have relied on us since 1993."
      />

      <div className="container why">
        <nav className="why__toc" aria-label="On this page">
          <p className="why__toc-title">On this page</p>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'is-active' : ''} aria-current={active === s.id ? 'true' : undefined}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="why__content">
          <Block
            id="originals"
            n="01"
            title="Original products, without exception."
            lede="We have never supplied compatibles, refilled cartridges or refurbished hardware, and we never will."
            aside={
              <ul className="wstrike" aria-label="Products we do not supply">
                <li><s>Compatibles</s></li>
                <li><s>Refills</s></li>
                <li><s>Refurbished</s></li>
                <li className="wstrike__yes">Originals only</li>
              </ul>
            }
          >
            <p>
              Cheaper alternatives can look like a saving until they fail. Original products are built and tested to
              work with the equipment they were designed for, and they keep your manufacturer warranty intact.
            </p>
            <p>
              Manufacturer warranties typically exclude supplies that have been refilled, remanufactured or tampered
              with. HP’s own ink and toner warranty, for example, does not cover refilled or remanufactured
              products. Buying original protects both your output and your cover.
            </p>
          </Block>

          <Block
            id="experience"
            n="02"
            title="More than three decades in distribution."
            lede={`Goldline has been supplying businesses with IT products since ${company.founded}.`}
            aside={
              <div className="wfigure">
                <span className="wfigure__num num">{company.experienceLabel}</span>
                <span className="wfigure__label">years supplying business technology from {company.city}</span>
              </div>
            }
          >
            <p>
              In that time the products have changed many times over. The fundamentals of good distribution haven’t:
              knowing the range, holding the right stock, and understanding what a business actually needs before
              recommending what to buy.
            </p>
          </Block>

          <Block
            id="manufacturers"
            n="03"
            title="Established manufacturer relationships."
            lede="Goldline is an authorised distributor for seven of the industry’s leading manufacturers."
            aside={
              <ul className="wlogos">
                {authorisedBrands.map((b) => (
                  <li key={b.slug}><BrandMark brand={b} /></li>
                ))}
              </ul>
            }
          >
            <p>
              Authorised distribution means products come through the manufacturer’s own channel, with the
              manufacturer’s quality assurance behind them. Alongside these, we supply a wider portfolio of trusted
              brands under the same originals-only rule.
            </p>
            <p><Link to="/brands" className="text-link">See all the brands we supply</Link></p>
          </Block>

          <Block
            id="infrastructure"
            n="04"
            title="Infrastructure built for availability."
            lede="Ready stock means shorter waits and fewer surprises."
            aside={
              <dl className="wstats">
                <div><dt>Offices</dt><dd className="num">{company.offices}</dd></div>
                <div><dt>Warehouses</dt><dd className="num">{company.warehouses}</dd></div>
              </dl>
            }
          >
            <p>
              Goldline operates from {company.offices} offices and keeps ready stock across {company.warehouses} warehouses.
              Holding inventory ourselves means many orders can be fulfilled from stock rather than sourced after the
              order is placed.
            </p>
          </Block>

          <Block
            id="quality"
            n="05"
            title="Quality assured, twice over."
            lede="Every product we supply carries quality assurance from Goldline and from the original manufacturer."
          >
            <p>
              Because we supply only original stock through established channels, you get two layers of
              accountability: ours as your supplier, and the manufacturer’s through its own warranty and support.
            </p>
          </Block>

          <Block
            id="transparency"
            n="06"
            title="Transparent business practices."
            lede="Honest, fair and transparent dealings with our customers, employees, vendors and principals."
          >
            <p>
              That principle has guided Goldline since the start. In practice it means clear quotations, candid
              advice about availability, and a relationship that doesn’t depend on the small print.
            </p>
          </Block>

          <Block
            id="support"
            n="07"
            title="A team you can talk to."
            lede="Speak directly with people who know the products and know your account."
            aside={
              <ul className="wcontact">
                <li>
                  <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                  <a href={primaryPhone.href} className="num">{primaryPhone.display}</a>
                </li>
                <li>
                  <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                  <a href={`mailto:${company.enquiryEmail}`}>{company.enquiryEmail}</a>
                </li>
              </ul>
            }
          >
            <p>
              Call our board line, email the team or send a requirement through our enquiry form. You’ll be dealing
              directly with the Goldline team.
            </p>
          </Block>
        </div>
      </div>

      <CTA variant="compact" />
    </>
  )
}
