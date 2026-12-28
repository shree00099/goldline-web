import { company } from '../../config/company'

/**
 * Per-page metadata. React 19 hoists <title>, <meta> and <link> into <head>;
 * the prerender script (scripts/prerender.mjs) writes the same tags into each
 * static HTML file for crawlers.
 */
export default function Seo({ title, description, path = '/', image = '/og-image.jpg', type = 'website', noindex = false }) {
  const fullTitle = title ? `${title} | ${company.legalName}` : `${company.legalName} | IT Products Distributor, Mumbai`
  const url = `${company.siteUrl}${path === '/' ? '/' : path}`
  const img = image.startsWith('http') ? image : `${company.siteUrl}${image}`
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={company.legalName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
    </>
  )
}
