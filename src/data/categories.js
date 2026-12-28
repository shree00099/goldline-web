/**
 * Product categories. Order here is the order used in navigation and the catalogue.
 * `hero` images are crops of the original goldline.in homepage banners.
 */
export const categories = [
  {
    slug: 'computers-laptops',
    name: 'Computers & Laptops',
    short: 'Computers',
    summary: 'Business laptops, all-in-one desktops and tablets.',
    intro:
      'Laptops and all-in-one desktops for offices of every size, from single workstations to full team rollouts, plus Android tablets for field and front-desk use.',
    brands: ['HP', 'Dell', 'Lenovo'],
    hero: { src: '/images/crops/laptops.webp', width: 899, height: 356 },
    thumb: '/images/products/delllap3.jpg',
  },
  {
    slug: 'printers',
    name: 'Printers & Printing Solutions',
    short: 'Printers',
    summary: 'Inkjet, ink-tank and laser printers and multifunction devices.',
    intro:
      'Inkjet, ink-tank and laser printers, from compact single-function models to multifunction devices that print, copy, scan and fax, from six of the industry’s leading manufacturers.',
    brands: ['HP', 'Samsung', 'Canon', 'Brother', 'Epson', 'Ricoh'],
    hero: { src: '/images/crops/hp-officejet.webp', width: 382, height: 266 },
    thumb: '/images/products/hp4.jpg',
  },
  {
    slug: 'apple',
    name: 'Apple Products',
    short: 'Apple',
    summary: 'iPhone and iPad for business users.',
    intro: 'Apple iPhone and iPad devices for teams that work on iOS and iPadOS.',
    brands: ['Apple'],
    hero: null,
    thumb: '/images/products/ipad1.jpg',
  },
  {
    slug: 'samsung',
    name: 'Samsung Mobile Devices',
    short: 'Samsung',
    summary: 'Galaxy smartphones, Note, Tab and feature phones.',
    intro:
      'Samsung Galaxy smartphones, Galaxy Note and Galaxy Tab devices, and dependable feature phones for staff who need calling without the complexity.',
    brands: ['Samsung'],
    hero: { src: '/images/crops/galaxy-note-edge.webp', width: 420, height: 266 },
    thumb: '/images/products/mobile2.jpg',
  },
  {
    slug: 'storage',
    name: 'Storage & Data Solutions',
    short: 'Storage',
    summary: 'Hard drives, SSDs, pen drives and memory cards.',
    intro:
      'Internal and portable hard drives, solid-state and hybrid drives, USB pen drives and microSD cards for backup, expansion and everyday data transfer.',
    brands: ['Seagate', 'SanDisk', 'Samsung', 'Sony', 'HP'],
    hero: { src: '/images/crops/seagate-portable.webp', width: 210, height: 171 },
    thumb: '/images/products/external1.png',
  },
  {
    slug: 'targus-accessories',
    name: 'Targus Bags & Accessories',
    short: 'Targus',
    summary: 'Laptop cases, messengers and backpacks.',
    intro:
      'Targus laptop cases, messenger bags and backpacks: protective carry solutions for employees who take their computers between office, home and client sites.',
    brands: ['Targus'],
    hero: { src: '/images/crops/targus-bags.webp', width: 774, height: 243 },
    thumb: '/images/products/backpacks1.png',
  },
  {
    slug: 'consumables-paper',
    name: 'Paper & Printing Consumables',
    short: 'Consumables',
    summary: 'Original ink, toner, copier and specialty paper.',
    intro:
      'Original ink and toner cartridges, never compatibles or refills, alongside copier, inkjet and specialty paper to keep office printing running.',
    brands: ['HP', 'Samsung', 'Canon'],
    hero: { src: '/images/crops/hp-toner-range.webp', width: 486, height: 276 },
    thumb: '/images/consumables/hp-toner-cartridge.png',
  },
  {
    slug: 'peripherals-software',
    name: 'Other IT Peripherals & Software',
    short: 'Peripherals',
    summary: 'Laptop and desktop accessories, Microsoft licences.',
    intro:
      'The supporting items that complete a workstation: laptop and desktop accessories, and genuine Microsoft Windows and operating-system licences.',
    brands: ['Microsoft'],
    hero: null,
    thumb: null,
  },
]

export const getCategory = (slug) => categories.find((c) => c.slug === slug)
