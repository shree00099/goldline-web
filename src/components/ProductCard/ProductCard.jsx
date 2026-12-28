import { Link } from 'react-router-dom'
import { ArrowRight, FileText, Keyboard, Laptop, AppWindow, Layers } from 'lucide-react'
import { enquiryHref } from '../../lib/links'
import { getCategory } from '../../data/categories'
import './ProductCard.css'

// Lines without original photography get a quiet line icon instead of a stand-in image.
const fallbackIcons = {
  'copier-paper': FileText,
  'inkjet-specialty-paper': Layers,
  'laptop-accessories': Laptop,
  'desktop-accessories': Keyboard,
  'microsoft-licences': AppWindow,
}

export function ProductWell({ images = [], fallback: Fallback = Layers, label, size = 'md' }) {
  if (!images.length) {
    return (
      <div className={`pwell pwell--${size} pwell--empty`} aria-hidden="true">
        <Fallback size={size === 'lg' ? 56 : 40} strokeWidth={1.1} />
        {label && <span className="pwell__label">{label}</span>}
      </div>
    )
  }
  const shown = images.slice(0, 3)
  return (
    <div className={`pwell pwell--${size} pwell--n${shown.length}`}>
      {shown.map((img) => (
        <img
          key={img.src}
          src={img.src}
          width={img.width}
          height={img.height}
          alt=""
          loading="lazy"
          decoding="async"
          className="on-well pwell__img"
          style={{ '--w': img.width, '--h': img.height }}
        />
      ))}
    </div>
  )
}

export default function ProductCard({ product, figure, showCategory = false }) {
  const cat = getCategory(product.category)
  return (
    <article className="pc">
      <div className="pc__media">
        {figure && <span className="pc__fig num" aria-hidden="true">{figure}</span>}
        <ProductWell images={product.images} fallback={fallbackIcons[product.id]} label={product.brand} />
      </div>
      <div className="pc__body">
        <p className="pc__meta">
          <span>{product.brand}</span>
          {showCategory && cat && <><span aria-hidden="true">·</span><span>{cat.short}</span></>}
        </p>
        <h3 className="pc__name">{product.name}</h3>
        <p className="pc__desc">{product.description}</p>
        <Link to={enquiryHref(product.name)} className="pc__cta">
          Enquire
          <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          <span className="visually-hidden"> about {product.name}</span>
        </Link>
      </div>
    </article>
  )
}
