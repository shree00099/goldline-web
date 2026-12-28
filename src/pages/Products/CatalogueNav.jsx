import { NavLink } from 'react-router-dom'
import { categories } from '../../data/categories'
import { productsByCategory } from '../../data/products'

/** Category navigation: a sticky sidebar on desktop, a horizontal scroller on mobile. */
export default function CatalogueNav() {
  return (
    <nav className="catnav" aria-label="Product categories">
      <p className="catnav__title">Categories</p>
      <ul className="catnav__list">
        <li>
          <NavLink end to="/products" className="catnav__link">
            <span>All products</span>
          </NavLink>
        </li>
        {categories.map((c) => (
          <li key={c.slug}>
            <NavLink to={`/products/${c.slug}`} className="catnav__link">
              <span>{c.name}</span>
              <span className="catnav__count num">{productsByCategory(c.slug).length}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
