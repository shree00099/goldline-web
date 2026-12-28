/**
 * Product lines, not individual SKUs.
 *
 * The previous catalogue listed specific models from 2015–16 (iPhone 6S, Galaxy S6,
 * 5th-gen Intel laptops and so on). Those can't be presented as current stock, so the
 * catalogue is organised by product line instead. The original photographs show what
 * each line looks like, and every line leads to an enquiry for current models and availability.
 *
 * Descriptions stick to what the original catalogue supports: device type and function only.
 * No prices and no detailed specs.
 */

const p = (src, w = 148, h = 180) => ({ src: `/images/products/${src}`, width: w, height: h })
const c = (src, w, h) => ({ src, width: w, height: h })

export const products = [
  // ── Computers & Laptops ───────────────────────────────────────────
  {
    id: 'hp-laptops',
    name: 'HP laptops',
    brand: 'HP',
    category: 'computers-laptops',
    description: 'Mainstream business and everyday notebooks from HP’s 15-inch range.',
    images: [p('hplap1.jpg', 140), p('hplap4.jpg', 140)],
  },
  {
    id: 'hp-all-in-one',
    name: 'HP all-in-one desktops',
    brand: 'HP',
    category: 'computers-laptops',
    description: 'Space-saving desktops with the computer built into the display.',
    images: [p('hpdes4.jpg', 140), p('hpdes1.jpg', 140)],
  },
  {
    id: 'dell-laptops',
    name: 'Dell Inspiron & Vostro laptops',
    brand: 'Dell',
    category: 'computers-laptops',
    description: 'Inspiron notebooks for general use and Vostro notebooks built for small businesses.',
    images: [p('delllap1.jpg', 140), p('delllap3.jpg', 140)],
  },
  {
    id: 'dell-all-in-one',
    name: 'Dell all-in-one desktops',
    brand: 'Dell',
    category: 'computers-laptops',
    description: 'Inspiron One all-in-one desktops for reception, office and shared workstations.',
    images: [p('delldes2.jpg', 140), p('delldes1.jpg', 140)],
  },
  {
    id: 'lenovo-laptops',
    name: 'Lenovo IdeaPad & G-series laptops',
    brand: 'Lenovo',
    category: 'computers-laptops',
    description: 'Dependable everyday notebooks from Lenovo’s IdeaPad and G-series lines.',
    images: [p('len4.jpg', 140), p('len2.jpg', 140)],
  },
  {
    id: 'lenovo-all-in-one',
    name: 'Lenovo all-in-one desktops',
    brand: 'Lenovo',
    category: 'computers-laptops',
    description: 'Compact all-in-one desktops in black and white finishes.',
    images: [p('lendes3.jpg', 140), p('lendes1.jpg', 140)],
  },
  {
    id: 'lenovo-tablets',
    name: 'Lenovo Tab & Yoga tablets',
    brand: 'Lenovo',
    category: 'computers-laptops',
    description: 'Android tablets, including Yoga models with a built-in kickstand.',
    images: [p('lentab2.jpg', 140), p('lentab1.jpg', 140)],
  },

  // ── Printers ──────────────────────────────────────────────────────
  {
    id: 'hp-inkjet-aio',
    name: 'HP DeskJet Ink Advantage all-in-ones',
    brand: 'HP',
    category: 'printers',
    description: 'Inkjet all-in-ones for print, copy and scan, with wireless models available.',
    images: [p('hp1.jpg'), p('hp3.jpg')],
  },
  {
    id: 'hp-deskjet',
    name: 'HP DeskJet compact printers',
    brand: 'HP',
    category: 'printers',
    description: 'Entry-level inkjet all-in-ones for light office and home-office printing.',
    images: [p('hp2.jpg')],
  },
  {
    id: 'hp-laserjet-mfp',
    name: 'HP LaserJet multifunction printers',
    brand: 'HP',
    category: 'printers',
    description: 'Monochrome laser multifunction printers that print, copy and scan.',
    images: [p('hp4.jpg')],
  },
  {
    id: 'samsung-laser-mfp',
    name: 'Samsung laser multifunction printers',
    brand: 'Samsung',
    category: 'printers',
    description: 'Monochrome laser multifunction devices for print, copy and scan.',
    images: [p('sam1.jpg'), p('sam3.jpg')],
  },
  {
    id: 'samsung-laser',
    name: 'Samsung laser printers',
    brand: 'Samsung',
    category: 'printers',
    description: 'Compact single-function monochrome laser printers.',
    images: [p('sam4.jpg'), p('sam2.jpg')],
  },
  {
    id: 'canon-pixma',
    name: 'Canon PIXMA inkjet all-in-ones',
    brand: 'Canon',
    category: 'printers',
    description: 'Inkjet all-in-ones for document and photo printing, copying and scanning.',
    images: [p('can1.jpg'), p('can3.jpg')],
  },
  {
    id: 'canon-laser',
    name: 'Canon laser printers',
    brand: 'Canon',
    category: 'printers',
    description: 'Single-function monochrome laser printers, including wireless models.',
    images: [p('can2.jpg'), p('can4.jpg')],
  },
  {
    id: 'brother-laser',
    name: 'Brother laser printers',
    brand: 'Brother',
    category: 'printers',
    description: 'Monochrome laser printers, in single-function and multifunction models.',
    images: [p('brother2.jpg'), p('brother4.jpg')],
  },
  {
    id: 'brother-ink-tank',
    name: 'Brother ink-tank multifunction printers',
    brand: 'Brother',
    category: 'printers',
    description: 'Refillable ink-tank multifunction printers for high-volume colour printing.',
    images: [p('brother3.jpg')],
  },
  {
    id: 'epson-ink-tank',
    name: 'Epson L-series ink-tank printers',
    brand: 'Epson',
    category: 'printers',
    description: 'Ink-tank multifunction printers with flatbed scanning.',
    images: [p('eps1.jpg'), p('eps2.jpg')],
  },
  {
    id: 'epson-mono-ink-tank',
    name: 'Epson monochrome ink-tank printers',
    brand: 'Epson',
    category: 'printers',
    description: 'Monochrome ink-tank multifunction printers for print, copy and scan.',
    images: [p('eps4.jpg', 140)],
  },
  {
    id: 'ricoh-laser',
    name: 'Ricoh laser printers & multifunction devices',
    brand: 'Ricoh',
    category: 'printers',
    description: 'Monochrome laser printers and multifunction devices for office workloads.',
    images: [p('ricoh3.jpg', 140), p('ricoh1.jpg', 140)],
  },

  // ── Apple ─────────────────────────────────────────────────────────
  {
    id: 'apple-ipad',
    name: 'Apple iPad',
    brand: 'Apple',
    category: 'apple',
    description: 'iPad tablets for presentations, field work and mobile productivity.',
    images: [p('ipad2.jpg'), p('ipad3.jpg')],
  },
  {
    id: 'apple-iphone',
    name: 'Apple iPhone',
    brand: 'Apple',
    category: 'apple',
    description: 'iPhone smartphones for business users on iOS.',
    images: [p('iphone2.jpg'), p('iphone1.jpg')],
  },

  // ── Samsung mobile ────────────────────────────────────────────────
  {
    id: 'samsung-galaxy',
    name: 'Samsung Galaxy smartphones',
    brand: 'Samsung',
    category: 'samsung',
    description: 'Galaxy smartphones across the flagship, A-series and J-series ranges.',
    images: [p('mobile2.jpg'), p('mobile7.jpg'), p('mobile13.jpg')],
  },
  {
    id: 'samsung-galaxy-note',
    name: 'Samsung Galaxy Note',
    brand: 'Samsung',
    category: 'samsung',
    description: 'Large-screen Galaxy Note smartphones with the S Pen stylus.',
    images: [p('note2.jpg'), p('note1.jpg')],
  },
  {
    id: 'samsung-galaxy-tab',
    name: 'Samsung Galaxy Tab',
    brand: 'Samsung',
    category: 'samsung',
    description: 'Galaxy Tab Android tablets for work on the move.',
    images: [p('tab1.jpg'), p('tab3.jpg')],
  },
  {
    id: 'samsung-feature-phones',
    name: 'Samsung feature phones',
    brand: 'Samsung',
    category: 'samsung',
    description: 'Durable Guru and Metro keypad phones for calling and messaging.',
    images: [p('basic2.jpg'), p('basic6.jpg'), p('basic1.jpg')],
  },

  // ── Storage ───────────────────────────────────────────────────────
  {
    id: 'seagate-portable',
    name: 'Seagate portable drives',
    brand: 'Seagate',
    category: 'storage',
    description: 'Backup Plus and Slim portable hard drives for backup and data transport.',
    images: [p('external1.png'), p('external3.png')],
  },
  {
    id: 'seagate-internal',
    name: 'Seagate internal hard drives',
    brand: 'Seagate',
    category: 'storage',
    description: 'Barracuda desktop drives and Momentus laptop drives.',
    images: [p('internal1.png'), p('internal3.png')],
  },
  {
    id: 'seagate-ssd',
    name: 'Seagate SSD & hybrid drives',
    brand: 'Seagate',
    category: 'storage',
    description: 'Solid-state and solid-state hybrid drives for faster laptops and desktops.',
    images: [p('internal4.png'), p('internal5.png')],
  },
  {
    id: 'usb-pen-drives',
    name: 'USB pen drives',
    brand: 'SanDisk · Sony · HP',
    category: 'storage',
    description: 'USB flash drives from SanDisk, Sony and HP, including dual-connector models.',
    images: [p('pen1.jpg'), p('pen6.jpg'), p('pen3.jpg')],
  },
  {
    id: 'microsd-cards',
    name: 'microSD memory cards',
    brand: 'SanDisk · Samsung',
    category: 'storage',
    description: 'SanDisk Ultra and Samsung EVO microSDHC cards for phones, tablets and cameras.',
    images: [p('memory1.jpg'), p('memory4.jpg')],
  },

  // ── Targus ────────────────────────────────────────────────────────
  {
    id: 'targus-cases',
    name: 'Targus laptop cases & messengers',
    brand: 'Targus',
    category: 'targus-accessories',
    description: 'Topload cases and messenger bags with dedicated laptop and document compartments.',
    images: [p('laptopbags5.png'), p('laptopbags4.png')],
  },
  {
    id: 'targus-backpacks',
    name: 'Targus laptop backpacks',
    brand: 'Targus',
    category: 'targus-accessories',
    description: 'Padded laptop backpacks for commuting and business travel.',
    images: [p('backpacks1.png'), p('backpacks6.png')],
  },

  // ── Consumables & paper ───────────────────────────────────────────
  {
    id: 'hp-ink',
    name: 'Original HP ink cartridges',
    brand: 'HP',
    category: 'consumables-paper',
    description: 'Genuine HP ink cartridges for HP inkjet printers.',
    images: [c('/images/consumables/hp-ink-cartridge.png', 90, 108)],
  },
  {
    id: 'hp-toner',
    name: 'Original HP LaserJet toner',
    brand: 'HP',
    category: 'consumables-paper',
    description: 'Genuine HP LaserJet toner cartridges for monochrome and colour laser printers.',
    images: [c('/images/crops/hp-toner-range.webp', 486, 276)],
  },
  {
    id: 'samsung-toner',
    name: 'Original Samsung toner',
    brand: 'Samsung',
    category: 'consumables-paper',
    description: 'Genuine Samsung toner cartridges for Samsung laser printers and multifunction devices.',
    images: [c('/images/crops/samsung-toner.webp', 316, 232)],
  },
  {
    id: 'canon-cartridges',
    name: 'Original Canon cartridges',
    brand: 'Canon',
    category: 'consumables-paper',
    description: 'Genuine Canon toner and fax cartridges.',
    images: [c('/images/crops/canon-toner.webp', 468, 187)],
  },
  {
    id: 'copier-paper',
    name: 'Copier paper',
    brand: 'Paper',
    category: 'consumables-paper',
    description: 'Everyday copier paper for office printers and copiers.',
    images: [],
  },
  {
    id: 'inkjet-specialty-paper',
    name: 'Inkjet & specialty paper',
    brand: 'Paper',
    category: 'consumables-paper',
    description: 'Inkjet and specialty papers for presentation and photo-quality output.',
    images: [],
  },

  // ── Peripherals & software ────────────────────────────────────────
  {
    id: 'laptop-accessories',
    name: 'Laptop accessories',
    brand: 'Accessories',
    category: 'peripherals-software',
    description: 'Accessories that extend and protect business laptops.',
    images: [],
  },
  {
    id: 'desktop-accessories',
    name: 'Desktop accessories',
    brand: 'Accessories',
    category: 'peripherals-software',
    description: 'Peripherals and accessories to complete office workstations.',
    images: [],
  },
  {
    id: 'microsoft-licences',
    name: 'Microsoft Windows & OS licences',
    brand: 'Microsoft',
    category: 'peripherals-software',
    description: 'Genuine Microsoft Windows and operating-system licences.',
    images: [],
  },
]

export const productsByCategory = (slug) => products.filter((x) => x.category === slug)
