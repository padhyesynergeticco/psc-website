import { Award } from 'lucide-react'
import { galleryPhotos } from '@/lib/gallery'
const groups = [
  { key: 'award' as const, title: 'Awards & recognition', Icon: Award },
]

export function PhotoGallery() {
  return <section className="section" id="photos"><div className="container">
    <div className="section-intro"><span className="eyebrow">AWARDS &amp; RECOGNITION</span><h2>Recognition we are proud of.</h2><p>Moments from receiving appreciation and awards from the institutions we work with.</p></div>
    {groups.map(({ key, title, Icon }) => {
      const items = galleryPhotos.filter(p => p.category === key)
      if (items.length === 0) return null
      return <div className="photo-group" key={key}>
        <h3 className="photo-group-title"><Icon size={18} />{title}</h3>
        <div className={items.length % 3 === 0 ? "photo-grid" : "photo-grid photo-grid-2"}>{items.map(p => <figure className="photo-tile" key={p.src}>
          <a href={p.src} target="_blank" rel="noopener noreferrer" aria-label={`Open photo: ${p.caption}`}><img src={p.src} alt={p.caption} loading="lazy" style={{ objectPosition: p.focus || '50% 40%' }} /></a>
          <figcaption>{p.caption}</figcaption></figure>)}</div>
      </div>
    })}
  </div></section>
}
