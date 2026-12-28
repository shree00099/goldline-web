import Seo from '../../components/Seo/Seo'
import PageHeader from '../../components/PageHeader/PageHeader'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import Reveal from '../../components/Reveal/Reveal'
import GenuineBand from '../../components/GenuineBand/GenuineBand'
import CTA from '../../components/CTA/CTA'
import { company } from '../../config/company'
import './About.css'

// The product range exactly as the company described it on its previous website.
const range = [
  'Printers', 'Toner cartridges', 'Ink cartridges', 'Storage media',
  'Smartphones', 'Pen drives', 'Hard disks', 'Laptop bags',
  'Laptop accessories', 'Desktop accessories', 'Copier paper', 'Specialty paper',
  'Laptops', 'Microsoft Windows & OS licences',
]

const values = [
  { t: 'Honest', d: 'Straight answers on products, availability and pricing, including when the answer is “not yet”.' },
  { t: 'Fair', d: 'Dealings that work for both sides, because the relationships we value most are the ones that last.' },
  { t: 'Transparent', d: 'Clear terms with our customers, employees, vendors and principals. No surprises.' },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        path="/about"
        description={`Established in Mumbai in ${company.founded}, Goldline I Tech Solutions is a B2B distributor of genuine IT products with ${company.offices} offices and ${company.warehouses} warehouses.`}
      />
      <PageHeader
        crumbs={[{ label: 'About Us' }]}
        title="Built on Trust. Growing With Technology."
        lede={`For over three decades, Goldline has helped businesses source the technology they depend on: genuine products, supplied by people who know them.`}
        meta={[
          { value: company.founded, label: 'established in Mumbai' },
          { value: company.experienceLabel, label: 'years in distribution' },
          { value: company.offices, label: 'offices' },
          { value: company.warehouses, label: 'warehouses' },
        ]}
      />

      {/* ── Since 1993 ── */}
      <section className="section about-year" aria-labelledby="history-title">
        <div className="container about-year__grid">
          <Reveal className="about-year__figure" aria-hidden="true">
            <span className="about-year__num num">{company.founded}</span>
            <span className="about-year__caption">Founded in {company.city}</span>
          </Reveal>
          <Reveal className="about-year__copy" delay={100}>
            <p className="index"><b>01</b><span>Our history</span></p>
            <h2 id="history-title">Three decades in a fast-moving industry.</h2>
            <p className="lede">
              Goldline was established in {company.city} in {company.founded}. Technology has changed beyond
              recognition since then. What our customers need from a supplier hasn’t: products they can trust,
              delivered when they need them, by a team that stands behind them.
            </p>
            <p>
              That steadiness is what has kept Goldline in business for over thirty years, and it is what we
              continue to build on as the products we distribute keep evolving.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Who we are ── */}
      <section className="section section--soft" aria-labelledby="who-title">
        <div className="container">
          <SectionHeading
            layout="split"
            index="02"
            label="Who we are"
            id="who-title"
            title="A distributor of business technology, not a retailer."
            intro="We supply companies with the hardware, peripherals and consumables their teams use every day, sourced as original stock from the manufacturers."
          />
          <div className="about-range">
            <p className="about-range__label">Our quality-assured range</p>
            <ul className="about-range__list">
              {range.map((r, i) => (
                <Reveal as="li" key={r} delay={i * 25}>
                  <span className="about-range__n num">{String(i + 1).padStart(2, '0')}</span>
                  {r}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Mission & values ── */}
      <section className="section about-mission" aria-labelledby="mission-title">
        <div className="container">
          <p className="index"><b>03</b><span>Mission and values</span></p>
          <h2 id="mission-title" className="visually-hidden">Our mission</h2>
          <Reveal as="blockquote" className="about-mission__quote">
            <p>
              We at Goldline shall earn our clients’ respect and loyalty by providing the highest quality and
              value, helping them achieve their business and personal objectives with best-in-class IT products
              and solutions.
            </p>
          </Reveal>
          <ul className="about-values">
            {values.map((v, i) => (
              <Reveal as="li" key={v.t} delay={i * 80} className="about-values__item">
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Infrastructure ── */}
      <section className="section section--soft about-infra" aria-labelledby="infra-title">
        <div className="container about-infra__grid">
          <div className="about-infra__copy">
            <p className="index"><b>04</b><span>Distribution infrastructure</span></p>
            <h2 id="infra-title">Stock on hand, ready to move.</h2>
            <p className="lede">
              A distributor is only as good as its availability. Goldline operates from {company.offices} offices and
              keeps ready stock across {company.warehouses} warehouses, so orders can be fulfilled promptly rather
              than sourced after the fact.
            </p>
            <p className="about-infra__note">
              Quality assurance on every item is backed by Goldline and by the original manufacturer.
            </p>
          </div>
          <Reveal as="figure" className="about-infra__figure" delay={100}>
            <div className="about-infra__stage">
              <img className="about-infra__mfp" src="/images/crops/samsung-mfp.webp" width="304" height="282" alt="Samsung laser multifunction printer" loading="lazy" decoding="async" />
              <img className="about-infra__toner-a" src="/images/crops/canon-toner.webp" width="468" height="187" alt="Boxed original Canon toner cartridges" loading="lazy" decoding="async" />
              <img className="about-infra__toner-b" src="/images/crops/samsung-toner.webp" width="316" height="232" alt="Boxed original Samsung toner cartridges" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <span className="num">{company.warehouses}</span> warehouses · original hardware and supplies held as ready stock
            </figcaption>
          </Reveal>
        </div>
      </section>

      {/* ── Genuine commitment ── */}
      <GenuineBand id="about-genuine-title" title="Originals only. It has always been that way." />

      {/* ── Customer relationships ── */}
      <section className="section about-rel" aria-labelledby="rel-title">
        <div className="container about-rel__grid">
          <div>
            <p className="index"><b>05</b><span>Customer relationships</span></p>
            <h2 id="rel-title">We measure success in repeat orders.</h2>
          </div>
          <div className="about-rel__copy">
            <p className="lede">
              Most of what we do happens long after the first order: the second order, the tenth, the call when a
              requirement changes at short notice.
            </p>
            <p>
              We work to earn that continuity the only way it can be earned: by supplying genuine products, being
              straightforward about availability and lead times, and treating every client’s requirement as seriously
              as our own business.
            </p>
          </div>
        </div>
      </section>

      <CTA title="Let’s discuss what your business needs." text="Tell us what you’re sourcing and our team will come back to you with availability and next steps." />
    </>
  )
}
