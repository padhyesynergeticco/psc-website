'use client'

import { useState } from 'react'

// Main image plus clickable thumbnails. Thumbnails only show when a product has more than one image.
// Clicking the main image opens the full-size photo in a new tab (same behaviour as the Photos gallery).
export default function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0)
  return (
    <div className="gs-gallery">
      <a className="gs-gallery-main" href={images[i]} target="_blank" rel="noopener noreferrer" aria-label={`Open full image: ${alt}`}>
        <img src={images[i]} alt={alt} width={800} height={800} />
      </a>
      {images.length > 1 && (
        <div className="gs-gallery-thumbs" role="group" aria-label="Product images">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setI(idx)}
              aria-label={`Show image ${idx + 1} of ${images.length}`}
              aria-pressed={idx === i}
              className={idx === i ? 'is-active' : ''}
            >
              <img src={src} alt="" width={72} height={72} loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
