import { Link } from 'react-router-dom'
import Seo from '../../components/Seo/Seo'
import PageHeader from '../../components/PageHeader/PageHeader'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import Reveal from '../../components/Reveal/Reveal'
import { BrandMark } from '../../components/BrandStrip/BrandStrip'
import CTA from '../../components/CTA/CTA'
import { authorisedBrands, portfolioBrands } from '../../data/brands'
import { getCategory } from '../../data/categories'
import { company } from '../../config/company'
import './Brands.css'

function CategoryLinks({ slugs }) {
  if (!slugs.length) return <span className="brand__none">Enquire for availability</span>
  return (
    <ul className="brand__cats">
      {slugs.map((s) => {
        const c = getCategory(s)
        return c ? <li key={s}><Link to={`/products/${s}`}>{c.short}</Link></li> : null
      })}
    </ul>
  )
}

export default function Brands() {
  return (
    <>
      <Seo
        title="Brands"
        path="/brands"
        description="Goldline is an authorised distributor for HP, Samsung, Brother, Xerox, Canon, Microsoft and Seagate, and supplies Dell, Lenovo, Apple, Epson, Ricoh, Targus, SanDisk and Sony products."
      />
      <PageHeader
        crumbs={[{ label: 'Brands' }]}
        title="The brands behind our range."
        lede={`Since ${company.founded}, Goldline has built working relationships with the manufacturers whose products businesses rely on, and we supply every one of them as original stock.`}
        meta={[
          { value: authorisedBrands.length, label: 'authorised distribution relationships' },
          { value: portfolioBrands.length, label: 'further brands in our portfolio' },
        ]}
      />

      <section className="section" aria-labelledby="auth-title">
        <div className="container">
          <SectionHeading
            layout="split"
            index="01"
            label="Authorised distribution"
            id="auth-title"
            title="Authorised distributor for seven leading manufacturers."
            intro="For these brands, Goldline is an authorised distributor, so your products arrive through the manufacturer’s own distribution channel."
          />
          <ul className="bgrid">
            {authorisedBrands.map((b, i) => (
              <Reveal as="li" key={b.slug} className="brand" delay={(i % 4) * 60}>
                <div className="brand__logo"><BrandMark brand={b} size="lg" decorative /></div>
                <div className="brand__body">
                  <h3 className="brand__name">{b.name}</h3>
                  <p className="brand__covers">{b.covers}</p>
                  <CategoryLinks slugs={b.categories} />
                </div>
              </Reveal>
            ))}
            <li className="brand brand--note">
              <p>
                Looking for a brand you don’t see here? <Link to="/contact#enquiry" className="text-link">Ask our team</Link>.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="portfolio-title">
        <div className="container">
          <SectionHeading
            layout="split"
            index="02"
            label="Also in our portfolio"
            id="portfolio-title"
            title="A wider range of trusted technology brands."
            intro="Alongside our authorised lines, we supply products from these manufacturers, under the same originals-only rule."
          />
          <ul className="plist">
            {portfolioBrands.map((b, i) => (
              <Reveal as="li" key={b.slug} className="plist__row" delay={i * 30}>
                <span className="plist__name">{b.name}</span>
                <span className="plist__covers">{b.covers}</span>
                <CategoryLinks slugs={b.categories} />
              </Reveal>
            ))}
          </ul>
          <p className="brands__tm">
            All brand names, logos and trademarks are the property of their respective owners and are used here only
            to identify the products Goldline supplies.
          </p>
        </div>
      </section>

      <CTA variant="compact" title="Need a specific brand or model?" text="Tell us what you’re looking for and we’ll confirm availability across our range." />
    </>
  )
}
