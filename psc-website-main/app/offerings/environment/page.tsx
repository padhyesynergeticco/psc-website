import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, Check, ChevronRight } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { goshruti, site } from '@/lib/site'
import { goshrutiProducts } from '@/lib/goshruti-products'

export const metadata: Metadata = {
  title: 'GOSHRUTI Dhoop | Padhye Synergetic Company',
  description: 'GOSHRUTI dhoop in six flavours: Jasmine, Rudraksha, Masala, Plain, Musk Millennium and Flora. Pre-booking open.',
}

const promise = ['Made from cow dung and natural ingredients', 'Herbs and flowers for fragrance', 'Handmade in small batches', 'Paper-based packaging']
const alsoComing = ['Dhoop cones', 'Gau soap', 'Havan samidha', 'Cow dung cakes', 'Diyas']
const details = [
  '30 dhoop sticks in each box',
  'Ingredients: pure herbs, flowers and essential oils',
  'No charcoal',
  'No phthalates',
]

const phone = site.phone.replace(/\D/g, '')
const whatsapp = (text: string) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`

export default function GoshrutiPage() {
  // Once GOSHRUTI is live, this page sends visitors straight to the brand site.
  if (goshruti.url) redirect(goshruti.url)

  return (
    <>
      <SiteNav />
      <main>
        <section className="gs-landing">
          <div className="container">
            <div className="service-breadcrumb gs-breadcrumb"><Link href="/">Home</Link><ChevronRight size={14} /><span>Offerings</span><ChevronRight size={14} /><strong>GOSHRUTI</strong></div>

            <div className="gs-hero-new">
              <img className="gs-hero-photo" src="/goshruti/hero.webp" alt="GOSHRUTI Jasmine dhoop box with marigold and lit dhoop sticks" width={900} height={1125} />
              <div className="gs-hero-copy">
                <img className="gs-hero-logo" src="/goshruti-logo.jpg" alt="GOSHRUTI emblem" width={96} height={96} />
                <h1>GOSHRUTI</h1>
                <p className="gs-tagline">Tradition. Nature. <em>Timeless Living.</em></p>
                <p className="gs-marathi" lang="mr">वारसा परंपरेचाा, ठेवा निसर्गाचा</p>
                <p className="gs-intro">Our nature-inspired brand, rooted in Indian tradition. Pre-booking is now open for GOSHRUTI dhoop in six flavours.</p>
                <div className="env-soon-actions gs-actions">
                  <a className="button" href={whatsapp('Hello Goshruti, I would like to pre-book dhoop.')} target="_blank" rel="noopener noreferrer">Pre-book on WhatsApp <ArrowRight size={17} /></a>
                  <a className="button env-ghost" href="#flavours">See flavours</a>
                </div>
              </div>
            </div>

            <div className="gs-offer-section" id="flavours">
              <div className="gs-section-heading">
                <h2>Our dhoop</h2>
                <p>Six flavours. Tap a flavour to see details, or pre-book directly.</p>
              </div>
              <ul className="gs-flavour-grid">
                {goshrutiProducts.map((f) => (
                  <li key={f.id} className="gs-flavour-card">
                    <Link href={`/offerings/environment/${f.id}`} className="gs-flavour-link" aria-label={`View ${f.name} Dhoop details`}>
                      <img src={`/goshruti/${f.id}.webp`} alt={`${f.name} dhoop box`} width={600} height={502} loading="lazy" />
                      <h3>{f.name} Dhoop</h3>
                    </Link>
                    <a className="button" href={whatsapp(`Hello Goshruti, I would like to pre-book ${f.name} Dhoop.`)} target="_blank" rel="noopener noreferrer" aria-label={`Pre-book ${f.name} Dhoop on WhatsApp`}>Pre-book</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gs-offer-section">
              <div className="gs-promise-panel">
                <div>
                  <h2>About our <em>dhoop</em></h2>
                  <p>Dhoop is a traditional Indian incense, lit during daily puja, festivals, meditation and quiet moments at home. Its fragrance helps create a calm, welcoming atmosphere.</p>
                  <p>How to use: place the stick in a dhoop holder, light the tip, then gently blow out the flame and let it smoulder. Keep it on a heat-safe surface, away from children, pets and curtains. Never leave it unattended.</p>
                </div>
                <ul>{details.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
              </div>
            </div>

            <div className="gs-story">
              <div className="gs-story-heading">
                <h2>The meaning of <em>&lsquo;Go&rsquo;</em></h2>
              </div>
              <div className="gs-story-copy">
                <p><strong>Various Meanings of the Word &apos;Go&apos;:</strong> In Sanskrit and Vedic literature, the word &apos;Go&apos; does not merely mean a cow; it also signifies the Earth, speech (Saraswati), sunbeams, and the sensory organs (Jnanendriyas). Therefore, protecting the cow is synonymous with protecting the Earth and nature.</p>
                <p>In short, Shruti literature considers the cow to be the focal point of the environment, agriculture, health, and spirituality, granting her the highest status of a mother.</p>
                <p><strong>&apos;Gavo Vishwasya Matarah&apos; (Atharvaveda / Rigveda):</strong> In the Vedas, the cow is referred to as the &apos;Mother of the entire universe.&apos; Just as a mother selflessly nurtures her children, the cow nourishes all of humanity.</p>
                <p className="gs-marathi-copy" lang="mr">&apos;गो&apos; शब्दाचे विविध अर्थ: संस्कृत आणि वैदिक साहित्यात &apos;गो&apos; या शब्दाचा अर्थ केवळ गाय असा नसून पृथ्वी, वाणी (सरस्वती), सूर्यकिरण आणि ज्ञानेंद्रिये असाही होतो. गाईचे रक्षण करणे म्हणजेच पृथ्वी आणि निसर्गाचे रक्षण करणे होय.</p>
                <p className="gs-marathi-copy" lang="mr">थोडक्यात, श्रुती साहित्यात गाईला पर्यावरण, कृषी, आरोग्य आणि अध्यात्म यांचा केंद्रबिंदू मानून तिला मातेचा सर्वोच्च दर्जा दिला आहे</p>
                <p className="gs-marathi-copy" lang="mr">&apos;गावो विश्वस्य मातरः&apos; (अथर्ववेद / ऋग्वेद): वेदांमध्ये गाईला &apos;संपूर्ण विश्वाची माता&apos; म्हटले आहे. ज्याप्रमाणे आई आपल्या मुलांचे निस्वार्थपणे संगोपन करते, त्याचप्रमाणे गाय संपूर्ण मानवजातीचे पोषण करते.</p>
              </div>
            </div>

            <div className="gs-offer-section">
              <div className="gs-promise-panel">
                <div>
                  <h2>Our <em>promise</em></h2>
                  <p>Also coming: {alsoComing.join(', ')}.</p>
                </div>
                <ul>{promise.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
              </div>
            </div>

            <p className="gs-contact-new">
              A brand of {site.name}, {site.address}. Call or WhatsApp <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
              {site.email && <> or write to <a href={`mailto:${site.email}`}>{site.email}</a></>}. <Link href="/contact">Contact us</Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter variant="goshruti" />
    </>
  )
}
