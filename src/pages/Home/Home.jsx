import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import Seo from '../../components/Seo/Seo'
import Button from '../../components/Button/Button'
import Reveal from '../../components/Reveal/Reveal'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import BrandStrip from '../../components/BrandStrip/BrandStrip'
import GenuineBand from '../../components/GenuineBand/GenuineBand'
import CTA from '../../components/CTA/CTA'
import { company } from '../../config/company'
import { authorisedBrands, portfolioBrands } from '../../data/brands'
import './Home.css'

/* ── Hero: copy on the left, a catalogue "plate" of original product imagery on the right ── */
const plates = [
  { to: '/products/computers-laptops', n: '01', label: 'Computers & laptops', src: '/images/crops/laptops.webp', w: 899, h: 356, lead: true },
  { to: '/products/printers', n: '02', label: 'Printing', src: '/images/crops/hp-officejet.webp', w: 382, h: 266 },
  { to: '/products/storage', n: '03', label: 'Storage', src: '/images/crops/seagate-portable.webp', w: 210, h: 171 },
  { to: '/products/samsung', n: '04', label: 'Mobile', src: '/images/crops/galaxy-note-edge.webp', w: 420, h: 266 },
]

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__est">
            <span className="hero__est-mark" aria-hidden="true" />
            Established {company.founded} · {company.city}
          </p>
          <h1 id="hero-title" className="hero__title">
            Technology Distribution. <span>Built on Trust.</span>
          </h1>
          <p className="hero__lede">
            Connecting businesses with genuine technology products, trusted brands and dependable
            distribution solutions since {company.founded}.
          </p>
          <div className="hero__actions">
            <Button to="/products" size="lg">Explore Our Products</Button>
            <Button to="/contact" variant="secondary" size="lg" arrow={false}>Talk to Our Team</Button>
          </div>
          <ul className="hero__assure">
            <li><Check size={16} strokeWidth={2} aria-hidden="true" />Original products only</li>
            <li><Check size={16} strokeWidth={2} aria-hidden="true" />Ready stock across {company.warehouses} warehouses</li>
          </ul>
        </div>

        <div className="hero__visual">
        <span className="hero__vert" aria-hidden="true">Goldline · Since {company.founded}</span>
        <nav className="hero__plate" aria-label="Featured product categories">
          {plates.map((p, i) => (
            <Link
              key={p.to}
              to={p.to}
              className={`plate ${p.lead ? 'plate--lead' : ''}`}
              style={{ '--d': `${120 + i * 90}ms` }}
            >
              <span className="plate__img">
                <img
                  src={p.src}
                  width={p.w}
                  height={p.h}
                  alt=""
                  fetchPriority={p.lead ? 'high' : undefined}
                  decoding="async"
                />
              </span>
              <span className="plate__cap">
                <span className="plate__n num">{p.n}</span>
                {p.label}
                <ArrowUpRight size={15} strokeWidth={1.75} className="plate__arrow" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </nav>
        </div>
      </div>
    </section>
  )
}

/* ── Stats ledger ── */
function Stats() {
  const items = [
    { value: String(company.founded), label: 'Established in Mumbai' },
    { value: company.experienceLabel, label: 'Years in IT distribution' },
    { value: String(company.offices), label: 'Offices serving our clients' },
    { value: String(company.warehouses), label: 'Warehouses with ready stock' },
  ]
  return (
    <section className="stats" aria-label="Goldline at a glance">
      <div className="container">
        <ul className="stats__row">
          {items.map((s, i) => (
            <Reveal as="li" key={s.label} className="stats__item" delay={i * 80}>
              <span className="stats__value num">{s.value}</span>
              <span className="stats__label">{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Company introduction ── */
function Intro() {
  return (
    <section className="section intro" aria-labelledby="intro-title">
      <div className="container intro__grid">
        <Reveal className="intro__head">
          <p className="index"><b>01</b><span>Who we are</span></p>
          <h2 id="intro-title" className="intro__title">More Than Three Decades of Delivering Technology.</h2>
        </Reveal>

        <Reveal as="figure" className="intro__quote" delay={80}>
          <blockquote>
            <p>Honest, fair and transparent dealings with our customers, employees, vendors and principals.</p>
          </blockquote>
          <figcaption>The principle behind every order we fulfil</figcaption>
        </Reveal>

        <Reveal className="intro__body" delay={140}>
          <p className="intro__first">
            {company.legalName} was established in Mumbai in {company.founded}. For over three decades we have
            supplied businesses with the technology they rely on every day: computers and laptops,
            printers and original consumables, storage, mobile devices and the accessories that complete a workstation.
          </p>
          <p>
            We work as a distributor, not a retailer. That means stock held ready across {company.warehouses} warehouses,{' '}
            {company.offices} offices serving our clients, and established relationships with the manufacturers whose
            products we supply.
          </p>
          <p>And it means one rule we have never bent: we deal in originals only.</p>
          <Link to="/about" className="text-link intro__link">More about Goldline</Link>
        </Reveal>
      </div>
    </section>
  )
}

/* ── Product categories: a varied composition, not six identical cards ── */
function CategoryTile({ to, n, title, text, brands, className = '', tone = 'light', children, extra }) {
  return (
    <Reveal className={`ctile ctile--${tone} ${className}`}>
      <Link to={to} className="ctile__hit" aria-label={title} />
      <div className="ctile__media" aria-hidden="true">{children}</div>
      <div className="ctile__body">
        <span className="ctile__n num">{n}</span>
        <h3 className="ctile__title">{title}</h3>
        <p className="ctile__text">{text}</p>
        <div className="ctile__foot">
          {extra || <p className="ctile__brands">{brands}</p>}
          {!extra && (
            <span className="ctile__go" aria-hidden="true">View <ArrowRight size={15} strokeWidth={1.75} /></span>
          )}
        </div>
      </div>
    </Reveal>
  )
}

const img = (src, w, h, extra = '') => (
  <img src={src} width={w} height={h} alt="" loading="lazy" decoding="async" className={`on-well ${extra}`} />
)

function Categories() {
  return (
    <section className="section section--soft cats" aria-labelledby="cats-title">
      <div className="container">
        <SectionHeading
          layout="split"
          index="02"
          label="What we supply"
          id="cats-title"
          title="One supplier for the technology your business runs on."
          intro="Original stock from the manufacturers businesses already trust, with quality assurance backed by Goldline and the manufacturer."
        />

        <div className="cats__grid">
          <CategoryTile
            className="ctile--print"
            to="/products/printers"
            n="01"
            title="Printers & Printing Solutions"
            text="Inkjet, ink-tank and laser printers and multifunction devices for every office workload."
            brands="HP · Samsung · Canon · Brother · Epson · Ricoh"
          >
            {img('/images/crops/hp-officejet.webp', 382, 266, 'ctile__a')}
            {img('/images/crops/canon-pixma.webp', 412, 278, 'ctile__b')}
          </CategoryTile>

          <CategoryTile
            className="ctile--comp"
            to="/products/computers-laptops"
            n="02"
            title="Computers & Laptops"
            text="Business laptops, all-in-one desktops and tablets."
            brands="HP · Dell · Lenovo"
          >
            {img('/images/products/hplap1.jpg', 140, 180)}
            {img('/images/products/delllap3.jpg', 140, 180)}
            {img('/images/products/lendes3.jpg', 140, 180)}
          </CategoryTile>

          <CategoryTile
            className="ctile--store"
            to="/products/storage"
            n="03"
            title="Storage & Data Solutions"
            text="Hard drives, SSDs, pen drives and memory cards."
            brands="Seagate · SanDisk · Samsung"
          >
            {img('/images/crops/seagate-portable.webp', 210, 171)}
            {img('/images/products/internal1.png', 148, 180)}
          </CategoryTile>

          <CategoryTile
            className="ctile--mobile"
            to="/products/samsung"
            n="04"
            title="Mobile Devices & Tablets"
            text="Smartphones, tablets and feature phones."
            brands="Samsung · Apple · Lenovo"
            extra={
              <p className="ctile__links">
                <Link to="/products/samsung">Samsung range</Link>
                <Link to="/products/apple">Apple range</Link>
              </p>
            }
          >
            {img('/images/crops/galaxy-note-edge.webp', 420, 266)}
          </CategoryTile>

          <CategoryTile
            className="ctile--acc"
            to="/products/targus-accessories"
            n="05"
            title="Bags & Computer Accessories"
            text="Targus laptop cases and backpacks, plus laptop and desktop accessories."
            brands="Targus"
          >
            {img('/images/crops/targus-bags.webp', 774, 243)}
          </CategoryTile>

          <CategoryTile
            className="ctile--cons"
            tone="dark"
            to="/products/consumables-paper"
            n="06"
            title="Consumables & Paper"
            text="Original ink and toner, never refills. Copier and specialty paper."
            brands="HP · Samsung · Canon"
          >
            <img src="/images/crops/hp-toner-range.webp" width="486" height="276" alt="" loading="lazy" decoding="async" />
          </CategoryTile>
        </div>

        <div className="cats__foot">
          <p>Also in the catalogue: Apple iPhone and iPad, IT peripherals and genuine Microsoft licences.</p>
          <Link to="/products" className="text-link">View the full catalogue</Link>
        </div>
      </div>
    </section>
  )
}

/* ── Manufacturer relationships ── */
function Brands() {
  return (
    <section className="section brands-home" aria-labelledby="brands-title">
      <div className="container">
        <SectionHeading
          layout="split"
          index="03"
          label="Manufacturer relationships"
          id="brands-title"
          title="Authorised distribution for the brands businesses rely on."
          intro="Goldline is an authorised distributor for seven leading manufacturers and supplies a wider portfolio of trusted technology brands."
        />
        <Reveal>
          <BrandStrip brands={authorisedBrands} />
        </Reveal>
        <div className="brands-home__more">
          <p className="brands-home__label">Also in our portfolio</p>
          <ul className="brands-home__list">
            {portfolioBrands.map((b) => <li key={b.slug}>{b.name}</li>)}
          </ul>
          <Link to="/brands" className="text-link brands-home__link">Explore our brands</Link>
        </div>
      </div>
    </section>
  )
}

/* ── Why Goldline: editorial numbered list ── */
const reasons = [
  { t: 'Genuine products only', d: 'Original, manufacturer-sourced products. Never compatibles, refills or refurbished stock.' },
  { t: 'Established industry experience', d: `Supplying businesses with IT products since ${company.founded}: over three decades of sourcing, stocking and delivering technology.` },
  { t: 'Reliable distribution network', d: `${company.offices} offices and ${company.warehouses} warehouses holding ready stock for immediate delivery.` },
  { t: 'Quality assurance', d: 'Quality backed twice: by Goldline, and by the original equipment manufacturer.' },
  { t: 'Customer-first approach', d: 'Our aim is to earn our clients’ respect and loyalty by delivering the highest quality and value.' },
  { t: 'Transparent business practices', d: 'Honest, fair and transparent dealings with customers, employees, vendors and principals.' },
]

function Why() {
  return (
    <section className="section section--soft why-home" aria-labelledby="why-title">
      <div className="container why-home__grid">
        <div className="why-home__aside">
          <p className="index"><b>04</b><span>Why Goldline</span></p>
          <h2 id="why-title" className="why-home__title">Why businesses choose Goldline as their IT supply partner.</h2>
          <p className="why-home__text">
            Distribution is a long-term relationship. These are the commitments we have built ours on since {company.founded}.
          </p>
          <Button to="/why-goldline" variant="secondary">Why Goldline</Button>
        </div>
        <ol className="why-home__list">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.t} className="why-home__item" delay={i * 50}>
              <span className="why-home__n num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="why-home__t">{r.t}</h3>
              <p className="why-home__d">{r.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.legalName,
    url: company.siteUrl,
    logo: `${company.siteUrl}/images/brand/goldline-logo-original.png`,
    foundingDate: String(company.founded),
    email: company.enquiryEmail,
    telephone: '+91-22-4213-1000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${company.address.lines[0]}, ${company.address.lines[1]}`,
      addressLocality: company.address.locality,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: company.address.country,
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        description={`Goldline I Tech Solutions is a Mumbai-based B2B distributor of genuine IT products since ${company.founded}: computers, printers, storage, mobile devices and original consumables from HP, Samsung, Canon, Brother, Seagate and more.`}
      />
      <OrganizationJsonLd />
      <Hero />
      <Stats />
      <Intro />
      <Categories />
      <GenuineBand />
      <Brands />
      <Why />
      <CTA />
    </>
  )
}
