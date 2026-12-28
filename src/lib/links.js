/** Link to the contact page with the enquiry form prefilled for a product or category. */
export const enquiryHref = (subject) =>
  subject ? `/contact?product=${encodeURIComponent(subject)}#enquiry` : '/contact#enquiry'

export const categoryHref = (slug) => `/products/${slug}`
