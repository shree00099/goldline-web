/**
 * Single source of truth for Goldline's business information.
 *
 * Everything here comes from the company's previous website (goldline.in,
 * crawled December 2026). Items the client still needs to confirm are listed
 * in `needsConfirmation` at the bottom of this file and in README.md.
 * Nothing on the site should hard-code a phone number, email or address:
 * import it from here.
 */

export const company = {
  name: 'Goldline',
  legalName: 'Goldline I Tech Solutions Pvt. Ltd.',
  founded: 1993,
  /** Shown as "30+ years". Kept static so the claim never drifts at build time. */
  experienceLabel: '30+',
  city: 'Mumbai',
  offices: 3,
  warehouses: 4,

  siteUrl: 'https://www.goldline.in', // CONFIRM: final production domain

  address: {
    lines: ['Arun Chambers, Basement No. 17', 'Tardeo, Mumbai Central (West)', 'Mumbai 400034'],
    locality: 'Mumbai',
    region: 'Maharashtra',
    postalCode: '400034',
    country: 'IN',
    mapsQuery: 'Arun Chambers, Tardeo, Mumbai 400034',
  },

  phones: [
    // The old site printed this as both "(022) 421-31000" and "022-42131000" — same number.
    { id: 'board', label: 'Board line', display: '022 4213 1000', href: 'tel:+912242131000' },
    { id: 'mobile', label: 'Mobile', display: '+91 90293 67707', href: 'tel:+919029367707' },
  ],

  emails: [
    // CONFIRM: the old homepage listed enquiry@, the old contact page listed sales@ and admin@.
    { id: 'enquiry', label: 'General enquiries', address: 'enquiry@goldline.in', public: true },
    { id: 'sales', label: 'Sales', address: 'sales@goldline.in', public: true },
    { id: 'admin', label: 'Administration', address: 'admin@goldline.in', public: false },
  ],

  /** Where the enquiry form sends to when no backend endpoint is configured. */
  enquiryEmail: 'enquiry@goldline.in',

  /**
   * Optional form backend. Leave empty to use the email-app fallback.
   * When set, the form POSTs JSON: { name, email, phone, company, product, message }.
   */
  enquiryEndpoint: import.meta.env?.VITE_ENQUIRY_ENDPOINT || '',

  /** Social profiles are hidden until the client confirms they are official and active. */
  social: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/Goldline-I-Tech-Solutions-Pvt-Ltd-1409338382637939/', enabled: false },
    { id: 'twitter', label: 'X (Twitter)', href: 'https://twitter.com/goldlineitech', enabled: false },
  ],
}

export const publicEmails = company.emails.filter((e) => e.public)
export const primaryPhone = company.phones[0]
export const currentYear = new Date().getFullYear()
export const yearsInBusiness = new Date().getFullYear() - company.founded

/** Open questions for the client. Not rendered on the site. */
export const needsConfirmation = [
  'Which email should receive website enquiries: enquiry@, sales@ or both? admin@ is hidden for now.',
  'The old site showed a fax number "088-85412369", which is not a Mumbai number. It has been left out.',
  'Authorised distributor status for HP, Samsung, Brother, Xerox, Canon, Microsoft and Seagate (claimed on the old site): is each one still current?',
  'Are Dell, Lenovo, Apple, Epson, Ricoh, Targus, SanDisk and Sony still part of the range?',
  'Networking products: the brief mentions them, but the old site never did. They are left off until confirmed.',
  'Locations of the 3 offices and 4 warehouses, if they should be shown.',
  'Facebook and X profiles: are they official and still active? (Google+ and the personal LinkedIn link have been removed.)',
  'Business hours, GSTIN and any certifications worth showing.',
  'The final production domain and HTTPS certificate.',
]
