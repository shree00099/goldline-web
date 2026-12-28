/**
 * Manufacturer relationships.
 *
 * relationship: 'authorised': Goldline's previous website stated it is an authorised
 *   distributor for this brand. CONFIRM each one is still current before launch.
 * relationship: 'portfolio': the brand appeared in Goldline's product catalogue, with no
 *   authorisation claim. Describe it only as part of the range.
 *
 * Logos are the files used on the original site. Brands without a logo file are shown
 * as plain text set in the site typeface. We never redraw a manufacturer's logo.
 */
export const brands = [
  { slug: 'hp', name: 'HP', relationship: 'authorised', logo: { src: '/images/brands/hp.png', width: 90, height: 67 }, categories: ['printers', 'computers-laptops', 'consumables-paper', 'storage'], covers: 'Printers, laptops, all-in-one desktops, original ink and toner' },
  { slug: 'samsung', name: 'Samsung', relationship: 'authorised', logo: { src: '/images/brands/samsung.png', width: 157, height: 82 }, categories: ['samsung', 'printers', 'consumables-paper', 'storage'], covers: 'Galaxy devices, laser printers, original toner, memory cards' },
  { slug: 'brother', name: 'Brother', relationship: 'authorised', logo: { src: '/images/brands/brother.png', width: 110, height: 57 }, categories: ['printers'], covers: 'Laser and ink-tank printers' },
  { slug: 'xerox', name: 'Xerox', relationship: 'authorised', logo: { src: '/images/brands/xerox.png', width: 90, height: 61 }, categories: [], covers: 'Document and printing products' },
  { slug: 'canon', name: 'Canon', relationship: 'authorised', logo: { src: '/images/brands/canon.png', width: 110, height: 57 }, categories: ['printers', 'consumables-paper'], covers: 'PIXMA inkjet and laser printers, original cartridges' },
  { slug: 'microsoft', name: 'Microsoft', relationship: 'authorised', logo: { src: '/images/brands/microsoft.png', width: 90, height: 67 }, categories: ['peripherals-software'], covers: 'Windows and operating-system licences' },
  { slug: 'seagate', name: 'Seagate', relationship: 'authorised', logo: { src: '/images/brands/seagate.png', width: 100, height: 61 }, categories: ['storage'], covers: 'Portable, internal, SSD and hybrid drives' },

  { slug: 'dell', name: 'Dell', relationship: 'portfolio', categories: ['computers-laptops'], covers: 'Inspiron and Vostro laptops, all-in-one desktops' },
  { slug: 'lenovo', name: 'Lenovo', relationship: 'portfolio', categories: ['computers-laptops'], covers: 'Laptops, all-in-one desktops, tablets' },
  { slug: 'apple', name: 'Apple', relationship: 'portfolio', categories: ['apple'], covers: 'iPhone and iPad' },
  { slug: 'epson', name: 'Epson', relationship: 'portfolio', categories: ['printers'], covers: 'Ink-tank printers' },
  { slug: 'ricoh', name: 'Ricoh', relationship: 'portfolio', categories: ['printers'], covers: 'Laser printers and multifunction devices' },
  { slug: 'targus', name: 'Targus', relationship: 'portfolio', categories: ['targus-accessories'], covers: 'Laptop cases and backpacks' },
  { slug: 'sandisk', name: 'SanDisk', relationship: 'portfolio', categories: ['storage'], covers: 'Pen drives and memory cards' },
  { slug: 'sony', name: 'Sony', relationship: 'portfolio', categories: ['storage'], covers: 'USB pen drives' },
]

export const authorisedBrands = brands.filter((b) => b.relationship === 'authorised')
export const portfolioBrands = brands.filter((b) => b.relationship === 'portfolio')
