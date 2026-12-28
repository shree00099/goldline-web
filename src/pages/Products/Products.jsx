import { Link } from 'react-router-dom'
import { ArrowRight, Keyboard } from 'lucide-react'
import Seo from '../../components/Seo/Seo'
import PageHeader from '../../components/PageHeader/PageHeader'
import Reveal from '../../components/Reveal/Reveal'
import Button from '../../components/Button/Button'
import CTA from '../../components/CTA/CTA'
import { categories } from '../../data/categories'
import { products, productsByCategory } from '../../data/products'
import { brands } from '../../data/brands'
import CatalogueNav from './CatalogueNav'
import './Products.css'

function Thumbs({ slug }) {
  const imgs = productsByCategory(slug)
    .flatMap((p) => p.images.slice(0, 1))
    .filter((img) => img.width <= 160) // catalogue photos only, not the wide banner crops
    .slice(0, 3)
  if (!imgs.length) {
    return (
      <span className="cindex__thumbs cindex__thumbs--empty" aria-hidden="true">
        <Keyboard size={28} strokeWidth={1.25} />
      </span>
    )
  }
  return (
    <span className="cindex__thumbs" aria-hidden="true">
      {imgs.map((img) => (
        <img key={img.src} src={img.src} width={img.width} height={img.height} alt="" loading="lazy" decoding="async" className="on-well" />
      ))}
    </span>
  )
}

export default function Products() {
  return (
    <>
      <Seo
        title="Products"
        path="/products"
        description="Browse Goldline’s range of genuine IT products: computers and laptops, printers, Apple and Samsung devices, storage, Targus bags, original ink, toner and paper, and Microsoft licences."
      />
      <PageHeader
        crumbs={[{ label: 'Products' }]}
        title="Our product range."
        lede="Eight categories of business technology, supplied as original stock from the manufacturers. Select a category to see the product lines we carry."
        meta={[
          { value: categories.length, label: 'categories' },
          { value: products.length, label: 'product lines' },
          { value: brands.length, label: 'brands' },
        ]}
      />

      <section className="section catalogue" aria-label="Product catalogue">
        <div className="container catalogue__grid">
          <aside className="catalogue__aside">
            <CatalogueNav />
          </aside>

          <div className="catalogue__main">
            <ol className="cindex">
              {categories.map((c, i) => {
                const count = productsByCategory(c.slug).length
                return (
                  <Reveal as="li" key={c.slug} className="cindex__row" delay={i * 40}>
                    <Link to={`/products/${c.slug}`} className="cindex__link">
                      <span className="cindex__n num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="cindex__main">
                        <span className="cindex__name">{c.name}</span>
                        <span className="cindex__sum">{c.summary}</span>
                        <span className="cindex__brands">{c.brands.join(' · ')}</span>
                      </span>
                      <Thumbs slug={c.slug} />
                      <span className="cindex__meta">
                        <span className="num">{count}</span> product {count === 1 ? 'line' : 'lines'}
                      </span>
                      <span className="cindex__arrow" aria-hidden="true"><ArrowRight size={18} strokeWidth={1.75} /></span>
                    </Link>
                  </Reveal>
                )
              })}
            </ol>

            <aside className="catalogue__note">
              <h2 className="catalogue__note-title">About this catalogue</h2>
              <p>
                Models in IT change quickly. Rather than list individual model numbers that may already be superseded,
                we show the product lines we supply. Tell us what you need, and our team will confirm current models,
                availability and pricing.
              </p>
              <Button to="/contact#enquiry" variant="secondary" size="sm">Send a product enquiry</Button>
            </aside>
          </div>
        </div>
      </section>

      <CTA variant="compact" title="Not sure which range fits your requirement?" text="Describe what you need and our team will recommend the right products and confirm availability." />
    </>
  )
}
