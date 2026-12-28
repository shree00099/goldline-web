import { categories } from './data/categories'

/** Every URL that gets a prerendered HTML file and a sitemap entry. */
export const staticRoutes = [
  '/',
  '/about',
  '/products',
  ...categories.map((c) => `/products/${c.slug}`),
  '/brands',
  '/why-goldline',
  '/contact',
]
