import { Link } from 'react-router-dom'
import Seo from '../../components/Seo/Seo'
import Button from '../../components/Button/Button'
import { categories } from '../../data/categories'
import './NotFound.css'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" noindex description="The page you were looking for could not be found." />
      <section className="section nf">
        <div className="container nf__grid">
          <div>
            <p className="nf__code num" aria-hidden="true">404</p>
            <h1 className="nf__title">This page isn’t in our catalogue.</h1>
            <p className="lede nf__text">The link may be out of date, or the page may have moved. Try one of these instead.</p>
            <div className="nf__actions">
              <Button to="/">Back to home</Button>
              <Button to="/contact" variant="secondary" arrow={false}>Contact us</Button>
            </div>
          </div>
          <nav aria-label="Product categories" className="nf__cats">
            <p className="nf__cats-title">Browse products</p>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}><Link to={`/products/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  )
}
