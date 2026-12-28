import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../../components/Seo/Seo'
import PageHeader from '../../components/PageHeader/PageHeader'
import ProductCard from '../../components/ProductCard/ProductCard'
import Reveal from '../../components/Reveal/Reveal'
import CTA from '../../components/CTA/CTA'
import { BrandMark } from '../../components/BrandStrip/BrandStrip'
import { categories, getCategory } from '../../data/categories'
import { productsByCategory } from '../../data/products'
import { brands } from '../../data/brands'
import { enquiryHref } from '../../lib/links'
import CatalogueNav from '../Products/CatalogueNav'
import NotFound from '../NotFound/NotFound'
import '../Products/Products.css'

/** Header visual: the category's banner crop, else its own product photography, else the brand mark. */
function CategoryMedia({ cat, items }) {
  if (cat.hero) {
    return <img src={cat.hero.src} width={cat.hero.width} height={cat.hero.height} alt="" decoding="async" fetchPriority="high" />
  }
  const imgs = items.flatMap((p) => p.images.slice(0, 2)).slice(0, 3)
  if (imgs.length) {
    return (
      <span className="pcat__media-row">
        {imgs.map((i) => <img key={i.src} src={i.src} width={i.width} height={i.height} alt="" decoding="async" className="on-well" />)}
      </span>
    )
  }
  const brand = brands.find((b) => b.name === cat.brands[0])
  return brand ? <span className="pcat__media-brand"><BrandMark brand={brand} size="lg" decorative /><span>Genuine {brand.name} licences</span></span> : null
}

export default function ProductCategory() {
  const { slug } = useParams()
  const cat = getCategory(slug)
  if (!cat) return <NotFound />

  const items = productsByCategory(cat.slug)
  const idx = categories.indexOf(cat)
  const num = String(idx + 1).padStart(2, '0')
  const next = categories[(idx + 1) % categories.length]

  return (
    <>
      <Seo
        title={cat.name}
        path={`/products/${cat.slug}`}
        description={`${cat.intro} Supplied by Goldline I Tech Solutions, Mumbai. Enquire for current models and availability.`}
      />
      <PageHeader
        crumbs={[{ to: '/products', label: 'Products' }, { label: cat.name }]}
        title={cat.name}
        lede={cat.intro}
        media={<CategoryMedia cat={cat} items={items} />}
        meta={[
          { value: num, label: `of ${categories.length} categories` },
          { value: items.length, label: items.length === 1 ? 'product line' : 'product lines' },
          { value: cat.brands.join(' · '), label: cat.brands.length === 1 ? 'brand' : 'brands', wide: true },
        ].filter((m) => m.value !== '')}
      />

      <section className="section catalogue" aria-label={`${cat.name} product lines`}>
        <div className="container catalogue__grid">
          <aside className="catalogue__aside">
            <CatalogueNav />
          </aside>

          <div className="catalogue__main">
            <div className="pcat__head">
              <p className="pcat__note">
                Photography is representative of each range. Models change often, so ask us for current models,
                availability and pricing.
              </p>
              <Link to={enquiryHref(cat.name)} className="text-link pcat__ask">Ask about a specific model</Link>
            </div>

            <div className="pgrid">
              {items.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 60} className="pgrid__cell">
                  <ProductCard product={p} figure={`${num}.${i + 1}`} />
                </Reveal>
              ))}
            </div>

            <Link to={`/products/${next.slug}`} className="pcat__next">
              <span className="pcat__next-label">Next category · {String(categories.indexOf(next) + 1).padStart(2, '0')}</span>
              <span className="pcat__next-name">{next.name}</span>
              <ArrowRight size={22} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTA variant="compact" />
    </>
  )
}
