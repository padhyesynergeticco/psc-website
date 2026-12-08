import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check, ChevronRight } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import ProductGallery from '@/components/product-gallery'
import Reviews from '@/components/reviews'
import { site } from '@/lib/site'
import {
  defaultDescription,
  defaultTagline,
  getGoshrutiProduct,
  goshrutiProducts,
} from '@/lib/goshruti-products'

type Props = { params: Promise<{ slug: string }> }

// Only the six known flavours exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return goshrutiProducts.map((p) => ({ slug: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = getGoshrutiProduct(slug)
  if (!p) return {}
  const title = `${p.name} Dhoop | GOSHRUTI | Padhye Synergetic Company`
  const description = `${p.tagline ?? defaultTagline}. ${p.packSize} per box. Pre-booking open on WhatsApp.`
  return {
    title,
    description,
    openGraph: { title, description, images: [`${site.url}${p.images[0]}`] },
  }
}

const details = [
  '30 dhoop sticks in each box',
  'Ingredients: pure herbs, flowers and essential oils',
  'No charcoal',
  'No phthalates',
  'Handmade in small batches',
  'Paper-based packaging',
]

const phone = site.phone.replace(/\D/g, '')
const whatsapp = (text: string) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`

export default async function GoshrutiProductPage({ params }: Props) {
  const { slug } = await params
  const p = getGoshrutiProduct(slug)
  if (!p) return notFound()

  const wa = whatsapp(`Hello Goshruti, I would like to pre-book ${p.name} Dhoop.`)
  const others = goshrutiProducts.filter((x) => x.id !== p.id)

  // Structured data for Google. No rating is included on purpose: ratings are added only when real reviews exist.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `GOSHRUTI ${p.name} Dhoop`,
    description: p.description ?? defaultDescription(p.name),
    image: p.images.map((src) => `${site.url}${src}`),
    brand: { '@type': 'Brand', name: 'GOSHRUTI' },
    ...(p.price
      ? { offers: { '@type': 'Offer', priceCurrency: 'INR', price: p.price, availability: 'https://schema.org/PreOrder' } }
      : {}),
  }

  return (
    <>
      <SiteNav />
      <main>
        <section className="gs-landing gs-pdp">
          <div className="container">
            <div className="service-breadcrumb gs-breadcrumb">
              <Link href="/">Home</Link><ChevronRight size={14} />
              <Link href="/offerings/environment">GOSHRUTI</Link><ChevronRight size={14} />
              <strong>{p.name} Dhoop</strong>
            </div>

            <div className="gs-pdp-top">
              <ProductGallery images={p.images} alt={`GOSHRUTI ${p.name} dhoop box`} />

              <div className="gs-pdp-buy">
                <span className="gs-eyebrow">GOSHRUTI &middot; DHOOP</span>
                <h1>{p.name} Dhoop</h1>
                <p className="gs-pdp-tagline">{p.tagline ?? defaultTagline}</p>
                <a className="gs-pdp-rating-link" href="#reviews">See customer reviews</a>

                <p className="gs-pdp-price">
                  {p.price ? `₹${p.price}` : 'Price on WhatsApp'}
                  <span>{p.packSize} per box</span>
                </p>
                <p className="gs-pdp-note"><span className="gs-coming-dot" aria-hidden="true" /> Pre-booking is open</p>

                <div className="gs-pdp-actions">
                  <a className="button" href={wa} target="_blank" rel="noopener noreferrer">Pre-book on WhatsApp <ArrowRight size={17} /></a>
                  <Link className="button env-ghost" href="/offerings/environment#flavours">All flavours</Link>
                </div>

                <ul className="gs-pdp-points">
                  {details.map((d) => <li key={d}><Check size={17} aria-hidden="true" />{d}</li>)}
                </ul>
              </div>
            </div>

            <div className="gs-pdp-section">
              <h2>About this dhoop</h2>
              <p>{p.description ?? defaultDescription(p.name)}</p>
            </div>

            <div className="gs-pdp-section">
              <h2>How to use</h2>
              <ol className="gs-pdp-steps">
                <li>Place the stick in a dhoop holder and light the tip.</li>
                <li>Gently blow out the flame and let it smoulder.</li>
                <li>Keep it on a heat-safe surface, away from children, pets and curtains.</li>
                <li>Never leave it unattended.</li>
              </ol>
            </div>

            <Reviews slug={p.id} productName={`${p.name} Dhoop`} />

            <div className="gs-pdp-section">
              <h2>Other flavours</h2>
              <ul className="gs-flavour-grid">
                {others.map((o) => (
                  <li key={o.id} className="gs-flavour-card">
                    <Link href={`/offerings/environment/${o.id}`} className="gs-flavour-link" aria-label={`View ${o.name} Dhoop details`}>
                      <img src={`/goshruti/${o.id}.webp`} alt={`${o.name} dhoop box`} width={600} height={502} loading="lazy" />
                      <h3>{o.name} Dhoop</h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a className="button gs-pdp-sticky" href={wa} target="_blank" rel="noopener noreferrer">Pre-book {p.name} on WhatsApp</a>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </main>
      <SiteFooter variant="goshruti" />
    </>
  )
}
