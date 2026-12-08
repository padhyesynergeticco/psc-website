import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Check } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";
import { goshrutiProducts, getGoshrutiProduct } from "@/lib/goshruti-products";
import ProductGallery from "@/components/product-gallery";

// If the build complains about params, use: { params: { slug: string } } and drop the awaits (older Next).
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return goshrutiProducts.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getGoshrutiProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name} Dhoop | GOSHRUTI`,
    description: `${p.tagline}. ${p.packSize}. Pre-book on WhatsApp.`,
    openGraph: { images: [p.images[0]] },
  };
}

const details = [
  "30 dhoop sticks in each box",
  "Ingredients: pure herbs, flowers and essential oils",
  "No charcoal",
  "No phthalates",
];

const phone = site.phone.replace(/\D/g, "");
const whatsapp = (text: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getGoshrutiProduct(slug);
  if (!p) notFound();

  const wa = whatsapp(`Hello Goshruti, I would like to pre-book ${p.name} Dhoop.`);
  const others = goshrutiProducts.filter((x) => x.id !== p.id);

  return (
    <>
      <SiteNav />
      <main>
        <section className="gs-pdp">
          <div className="container">
            <div className="service-breadcrumb gs-breadcrumb">
              <Link href="/">Home</Link><ChevronRight size={14} />
              <Link href="/offerings/environment">GOSHRUTI</Link><ChevronRight size={14} />
              <strong>{p.name} Dhoop</strong>
            </div>

            <div className="gs-pdp-top">
              <ProductGallery images={p.images} alt={`${p.name} dhoop box`} />

              <div className="gs-pdp-buy">
                <h1>{p.name} Dhoop</h1>
                <p className="gs-pdp-tagline">{p.tagline}</p>
                <p className="gs-pdp-rating">No reviews yet</p>
                <p className="gs-pdp-price">
                  {p.price ? `₹${p.price}` : "Price on WhatsApp"}
                  <span> · {p.packSize}</span>
                </p>
                <p className="gs-pdp-note">Pre-booking open</p>
                <a className="button" href={wa} target="_blank" rel="noopener noreferrer">
                  Pre-book on WhatsApp
                </a>
                <ul className="gs-pdp-points">
                  {details.map((d) => (
                    <li key={d}><Check size={16} aria-hidden="true" /> {d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="gs-pdp-section">
              <h2>About this dhoop</h2>
              <p>{p.description}</p>
            </div>

            <div className="gs-pdp-section">
              <h2>How to use</h2>
              <p>Place the stick in a dhoop holder, light the tip, then gently blow out the flame and let it smoulder. Keep it on a heat-safe surface, away from children, pets and curtains. Never leave it unattended.</p>
            </div>

            <div className="gs-pdp-section" id="reviews">
              <h2>Customer reviews</h2>
              <p>No reviews yet. Reviews from verified buyers will appear here after delivery.</p>
            </div>

            <div className="gs-pdp-section">
              <h2>Other flavours</h2>
              <ul className="gs-flavour-grid">
                {others.map((o) => (
                  <li key={o.id} className="gs-flavour-card">
                    <Link href={`/offerings/environment/${o.id}`} className="gs-flavour-link">
                      <img src={`/goshruti/${o.id}.webp`} alt={`${o.name} dhoop box`} width={600} height={502} loading="lazy" />
                      <h3>{o.name} Dhoop</h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <a className="button gs-pdp-sticky" href={wa} target="_blank" rel="noopener noreferrer">
          Pre-book {p.name} on WhatsApp
        </a>
      </main>
      <SiteFooter />
    </>
  );
}
