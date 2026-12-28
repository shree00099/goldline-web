import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import './Button.css'

/**
 * One button for every call to action.
 * - `to` renders a router Link, `href` a plain anchor, otherwise a <button>.
 * - variant: primary | secondary | light | ghost-light
 */
export default function Button({ to, href, variant = 'primary', size = 'md', arrow = true, icon: Icon, className = '', children, ...rest }) {
  const cls = `btn btn--${variant} btn--${size} ${className}`.trim()
  const content = (
    <>
      {Icon && <Icon className="btn__icon" size={18} strokeWidth={1.75} aria-hidden="true" />}
      <span>{children}</span>
      {arrow && !Icon && <ArrowRight className="btn__arrow" size={18} strokeWidth={1.75} aria-hidden="true" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>
  return <button type="button" className={cls} {...rest}>{content}</button>
}
