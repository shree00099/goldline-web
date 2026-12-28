import './BrandStrip.css'

/** Brand logo shown in a restrained monochrome treatment that takes on colour on hover. */
/** Set `decorative` when the brand name is already shown as text beside the logo. */
export function BrandMark({ brand, size = 'md', decorative = false }) {
  if (!brand.logo) return <span className={`bmark bmark--text bmark--${size}`}>{brand.name}</span>
  return (
    <img
      className={`bmark bmark--${size}`}
      src={brand.logo.src}
      width={brand.logo.width}
      height={brand.logo.height}
      alt={decorative ? '' : `${brand.name} logo`}
      loading="lazy"
      decoding="async"
    />
  )
}

/** A hairline-ruled row of brand cells, each with its logo and name. */
export default function BrandStrip({ brands, caption }) {
  return (
    <figure className="bstrip">
      <ul className="bstrip__row" style={{ '--count': brands.length }}>
        {brands.map((b) => (
          <li key={b.slug} className="bstrip__cell">
            <BrandMark brand={b} decorative />
            <span className="bstrip__name">{b.name}</span>
          </li>
        ))}
      </ul>
      {caption && <figcaption className="bstrip__caption">{caption}</figcaption>}
    </figure>
  )
}
