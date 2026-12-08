// GOSHRUTI dhoop products. Add, remove or reorder items here and every page updates.
// - `id` is the URL (/offerings/environment/<id>) and the image name (/public/goshruti/<id>.webp).
// - `images`: first image is the main one. Drop extra photos in /public/goshruti/ and list them here.
// - `price`, `tagline`, `description` are optional. Leave them out and the page shows safe defaults
//   ("Price on WhatsApp", a generic line, a generic description).

export type GoshrutiProduct = {
  id: string
  name: string
  images: string[]
  packSize: string
  price?: number // in rupees; leave out to show "Price on WhatsApp"
  tagline?: string
  description?: string
}

const img = (id: string) => `/goshruti/${id}.webp`

export const goshrutiProducts: GoshrutiProduct[] = [
  { id: 'jasmine', name: 'Jasmine', images: [img('jasmine')], packSize: '30 sticks' },
  { id: 'rudraksha', name: 'Rudraksha', images: [img('rudraksha')], packSize: '30 sticks' },
  { id: 'masala', name: 'Masala', images: [img('masala')], packSize: '30 sticks' },
  { id: 'plain', name: 'Plain', images: [img('plain')], packSize: '30 sticks' },
  { id: 'musk', name: 'Musk Millennium', images: [img('musk')], packSize: '30 sticks' },
  { id: 'flora', name: 'Flora', images: [img('flora')], packSize: '30 sticks' },
]

export const getGoshrutiProduct = (id: string) => goshrutiProducts.find((p) => p.id === id)

export const defaultTagline = 'Natural, handmade dhoop from cow dung, herbs and flowers'

export const defaultDescription = (name: string) =>
  `GOSHRUTI ${name} Dhoop is handmade in small batches from cow dung and natural ingredients, with herbs, flowers and essential oils for fragrance. Each box holds 30 dhoop sticks, made without charcoal and packed in paper-based packaging. Lit during daily puja, festivals, meditation and quiet moments at home.`
