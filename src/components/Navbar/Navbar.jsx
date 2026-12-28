import { useEffect, useRef, useState, useId } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X, Phone, Keyboard, ArrowRight } from 'lucide-react'
import { categories } from '../../data/categories'
import { company, primaryPhone } from '../../config/company'
import Button from '../Button/Button'
import './Navbar.css'

const links = [
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products', mega: true },
  { to: '/brands', label: 'Brands' },
  { to: '/why-goldline', label: 'Why Goldline' },
  { to: '/contact', label: 'Contact' },
]

function CategoryThumb({ cat }) {
  return (
    <span className="mega__thumb" aria-hidden="true">
      {cat.thumb ? (
        <img className="on-well" src={cat.thumb} alt="" width="40" height="48" loading="lazy" decoding="async" />
      ) : (
        <Keyboard size={20} strokeWidth={1.5} />
      )}
    </span>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileProducts, setMobileProducts] = useState(false)
  const location = useLocation()
  const closeTimer = useRef(null)
  const hoverOpenedAt = useRef(0)
  const triggerRef = useRef(null)
  const headerRef = useRef(null)
  const megaId = useId()
  const sheetId = useId()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus whenever the route changes (adjusting state during render, not in an effect).
  const routeKey = location.pathname + location.search
  const [lastRoute, setLastRoute] = useState(routeKey)
  if (routeKey !== lastRoute) {
    setLastRoute(routeKey)
    setMegaOpen(false)
    setMobileOpen(false)
    setMobileProducts(false)
  }

  // Escape / outside click for the mega menu.
  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        triggerRef.current?.focus()
      }
    }
    const onClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [megaOpen])

  // Lock page scroll behind the mobile sheet.
  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', mobileOpen)
    if (!mobileOpen) return
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const openMega = (e) => {
    clearTimeout(closeTimer.current)
    if (e?.pointerType === 'mouse' && !megaOpen) hoverOpenedAt.current = e.timeStamp
    setMegaOpen(true)
  }
  // A mouse click lands just after hover has already opened the menu; don't let it toggle closed.
  const onTriggerClick = (e) => {
    if (megaOpen && e.timeStamp - hoverOpenedAt.current < 600) return
    setMegaOpen((v) => !v)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140)
  }

  const productsActive = location.pathname.startsWith('/products')

  return (
    <header
      ref={headerRef}
      className={`nav ${scrolled ? 'is-scrolled' : ''} ${megaOpen ? 'is-mega' : ''} ${mobileOpen ? 'is-sheet' : ''}`}
    >
      <div className="container nav__inner">
        <Link to="/" className="nav__logo" aria-label={`${company.legalName}, home`}>
          <img src="/images/brand/goldline-logo.png" alt="Goldline" width="298" height="75" />
        </Link>

        <nav className="nav__main" aria-label="Main">
          <ul className="nav__list">
            {links.map((l) =>
              l.mega ? (
                <li key={l.to} className="nav__item" onPointerEnter={openMega} onPointerLeave={scheduleClose}>
                  <button
                    ref={triggerRef}
                    type="button"
                    className={`nav__link nav__trigger ${productsActive ? 'is-active' : ''}`}
                    aria-expanded={megaOpen}
                    aria-controls={megaId}
                    onClick={onTriggerClick}
                  >
                    {l.label}
                    <ChevronDown size={16} strokeWidth={1.75} className="nav__chev" aria-hidden="true" />
                  </button>
                </li>
              ) : (
                <li key={l.to} className="nav__item">
                  <NavLink to={l.to} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                    {l.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="nav__actions">
          <a className="nav__phone" href={primaryPhone.href}>
            <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="num">{primaryPhone.display}</span>
          </a>
          <Button to="/contact#enquiry" size="sm" arrow={false} className="nav__cta">
            Send an enquiry
          </Button>
          <button
            type="button"
            className="nav__burger"
            aria-expanded={mobileOpen}
            aria-controls={sheetId}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* ── Products mega menu (desktop) ── */}
      <div
        id={megaId}
        className="mega"
        hidden={!megaOpen}
        onPointerEnter={openMega}
        onPointerLeave={scheduleClose}
      >
        <div className="container mega__inner">
          <div className="mega__intro">
            <p className="mega__title">Our product range</p>
            <p className="mega__text">
              Eight categories of business technology from leading manufacturers. Originals only.
            </p>
            <Link to="/products" className="mega__all">
              Browse the full catalogue <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
          <ul className="mega__grid">
            {categories.map((cat, i) => (
              <li key={cat.slug}>
                <Link to={`/products/${cat.slug}`} className="mega__link">
                  <CategoryThumb cat={cat} />
                  <span className="mega__copy">
                    <span className="mega__name">
                      <span className="mega__num num">{String(i + 1).padStart(2, '0')}</span>
                      {cat.name}
                    </span>
                    <span className="mega__sum">{cat.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Mobile sheet ── */}
      <div id={sheetId} className="sheet" hidden={!mobileOpen}>
        <nav aria-label="Mobile" className="sheet__nav">
          <ul>
            {links.map((l) =>
              l.mega ? (
                <li key={l.to} className="sheet__item">
                  <button
                    type="button"
                    className="sheet__link"
                    aria-expanded={mobileProducts}
                    onClick={() => setMobileProducts((v) => !v)}
                  >
                    {l.label}
                    <ChevronDown size={20} strokeWidth={1.5} className="sheet__chev" aria-hidden="true" />
                  </button>
                  <ul className="sheet__sub" hidden={!mobileProducts}>
                    <li>
                      <Link to="/products" className="sheet__sublink sheet__sublink--all">All products</Link>
                    </li>
                    {categories.map((cat) => (
                      <li key={cat.slug}>
                        <Link to={`/products/${cat.slug}`} className="sheet__sublink">{cat.name}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={l.to} className="sheet__item">
                  <NavLink to={l.to} className="sheet__link">{l.label}</NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="sheet__foot">
          <Button to="/contact#enquiry" size="lg" className="sheet__cta">Send an enquiry</Button>
          <a href={primaryPhone.href} className="sheet__phone">
            <Phone size={16} strokeWidth={1.75} aria-hidden="true" /> {primaryPhone.display}
          </a>
        </div>
      </div>
    </header>
  )
}
