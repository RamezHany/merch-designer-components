export const CURRENCY = 'USD'

// Brand link shown in the About section and footer.
export const YOUTUBE_URL = 'https://example.com/demo-store'

const SIZES = ['S', 'M', 'L', 'XL', 'XXL']

// ink: colour of the logo and text on that garment colour.
export const products = {
  hoodie: {
    id: 'hoodie',
    name: 'Everyday Hoodie',
    file: 'hoodie.fig',
    price: 60,
    sizes: SIZES,
    colors: [
      { id: 'black', name: 'Black', hex: '#141414', ink: 'accent' },
      { id: 'white', name: 'White', hex: '#FAFAF7', ink: 'black' },
      { id: 'heather-grey', name: 'Heather Grey', hex: '#B9B9B9', ink: 'black' },
      { id: 'burgundy', name: 'Burgundy', hex: '#6D1F2C', ink: 'accent' },
      { id: 'navy', name: 'Navy', hex: '#1B2A49', ink: 'accent' },
    ],
    image: (c) => `products/hoodie-${c}.webp`,
  },
  tee: {
    id: 'tee',
    name: 'Classic Tee',
    file: 'tshirt.diff',
    price: 30,
    sizes: SIZES,
    colors: [
      { id: 'white', name: 'White', hex: '#FAFAF7', ink: 'black' },
      { id: 'black', name: 'Black', hex: '#141414', ink: 'accent' },
      { id: 'heather-grey', name: 'Heather Grey', hex: '#B9B9B9', ink: 'black' },
      { id: 'burgundy', name: 'Burgundy', hex: '#6D1F2C', ink: 'accent' },
    ],
    image: (c) => `products/tee-${c}.webp`,
  },
  mug: {
    id: 'mug',
    name: 'Ceramic Mug',
    file: 'mug.ctx',
    price: 20,
    colors: [
      { id: 'matte-black', name: 'Matte Black', hex: '#161616', ink: 'accent', inner: '#161616', rough: 0.82 },
      { id: 'white', name: 'White', hex: '#F7F6F1', ink: 'black', inner: '#F7F6F1', rough: 0.28 },
      { id: 'accent-blue', name: 'Accent Blue', hex: '#2E7CFF', ink: 'black', inner: '#F7F6F1', rough: 0.45 },
    ],
    image: (c) => `products/mug-${c}.webp`,
  },
  stickers: {
    id: 'stickers',
    name: 'Sticker Pack',
    file: 'stickers.keys',
    price: 12,
    colors: [{ id: 'pack', name: '6 Stickers', hex: '#2E7CFF', ink: 'black' }],
    image: () => 'products/stickers-pack.webp',
  },
}

export const dropOrder = ['hoodie', 'tee', 'mug', 'stickers']

export const dropNotes = {
  hoodie: 'The chest graphic, still inside its selection frame.',
  tee: 'One line removed, one line added.',
  mug: 'Coffee is your context window.',
  stickers: 'Six vinyl stickers for your laptop lid.',
}

export const stickers = [
  { id: 'cmdz', file: 'print/sticker-key-cmdz.svg', w: 313, h: 313, label: '⌘Z Undo' },
  { id: 'esc', file: 'print/sticker-key-esc.svg', w: 313, h: 313, label: 'Esc Reset' },
  { id: 'enter', file: 'print/sticker-key-enter.svg', w: 433, h: 313, label: 'Enter Add' },
  { id: 'typing', file: 'print/sticker-typing.svg', w: 413, h: 283, label: 'Live typing…' },
  { id: 'skeleton', file: 'print/sticker-skeleton.svg', w: 333, h: 373, label: 'Loading mark' },
  { id: 'aaa', file: 'print/sticker-aaa.svg', w: 333, h: 373, label: 'AAA contrast' },
]

export const sizeTable = {
  hoodie: [
    ['S', 68, 58], ['M', 70, 61], ['L', 72, 64], ['XL', 74, 67], ['XXL', 76, 70],
  ],
  tee: [
    ['S', 70, 52], ['M', 72, 55], ['L', 74, 58], ['XL', 76, 61], ['XXL', 78, 64],
  ],
}

export const specs = [
  { title: 'Everyday Hoodie', items: ['Heavyweight 400 gsm cotton', 'Relaxed boxy fit', 'Screen-printed chest mark', 'Five colors'] },
  { title: 'Classic Tee', items: ['Combed 220 gsm cotton', 'Classic crew neck', 'Two-tone screen print', 'Four colors'] },
  { title: 'Ceramic Mug', items: ['330 ml ceramic body', 'Full wrap-around bar print', 'Minimal store mark on reverse', 'Dishwasher safe'] },
  { title: 'Sticker Pack', items: ['Six vinyl stickers', 'Water & scratch resistant', 'Die-cut white border', 'For laptops or smooth surfaces'] },
]

export const faq = [
  {
    q: 'Is this a real store?',
    a: 'No. This is a demo storefront showcase; no checkout or real payments are active.',
  },
  {
    q: 'What materials are featured?',
    a: 'Heavyweight cotton fleece for the hoodie, 220 gsm cotton for the tee, 330 ml ceramic for the mug, and waterproof vinyl for the stickers.',
  },
  {
    q: 'How does sizing run?',
    a: 'Garments use a relaxed fit. Size down if you sit between two measurements.',
  },
  {
    q: 'Does the mark color adapt?',
    a: 'Yes. Dark colors pair with accent-blue ink and light colors pair with black ink for AAA contrast.',
  },
  {
    q: 'Where do orders ship?',
    a: 'This is a component library demo; shipping is disabled.',
  },
]
