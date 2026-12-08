'use client'

import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'

type Review = { name: string; rating: number; text: string; createdAt: string }

const Stars = ({ value }: { value: number }) => (
  <span className="gs-stars" role="img" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} size={16} aria-hidden="true" className={n <= Math.round(value) ? 'on' : ''} />
    ))}
  </span>
)

export default function Reviews({ slug, productName }: { slug: string; productName: string }) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [average, setAverage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  const [rating, setRating] = useState(0)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    fetch(`/api/reviews?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return
        if (d.success) {
          setReviews(d.reviews)
          setAverage(d.average)
        } else {
          setLoadError(true)
        }
      })
      .catch(() => !cancelled && setLoadError(true))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [slug])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    if (!rating) {
      setError('Please choose a star rating.')
      return
    }
    setSending(true)
    const form = e.currentTarget
    const data = new FormData(form)
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          rating,
          name: String(data.get('name') || ''),
          text: String(data.get('text') || ''),
          website: String(data.get('website') || ''),
        }),
      })
      const result = await res.json().catch(() => ({}))
      if (!res.ok || !result.success) throw new Error(result.message || 'Submission failed')
      setSent(true)
      setRating(0)
      form.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't submit your review. Please try again.")
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="gs-pdp-section" id="reviews">
      <h2>Customer reviews</h2>

      <div className="gs-rv">
        <div className="gs-rv-summary">
          {reviews.length > 0 ? (
            <>
              <p className="gs-rv-avg">{average.toFixed(1)}<span> / 5</span></p>
              <Stars value={average} />
              <p className="gs-rv-count">{reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}</p>
            </>
          ) : (
            <p className="gs-rv-empty">{loading ? 'Loading reviews…' : loadError ? 'Reviews could not be loaded right now.' : 'No reviews yet. Be the first to review this dhoop.'}</p>
          )}
        </div>

        <div className="gs-rv-list">
          {reviews.map((r, i) => (
            <article key={`${r.name}-${r.createdAt}-${i}`} className="gs-rv-item">
              <div className="gs-rv-head">
                <Stars value={r.rating} />
                <strong>{r.name}</strong>
                <time dateTime={r.createdAt}>{new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</time>
              </div>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </div>

      {sent ? (
        <div className="gs-rv-form gs-rv-thanks" role="status">
          <h3>Thank you for your review</h3>
          <p>It will appear here once our team has approved it.</p>
          <button type="button" className="button env-ghost" onClick={() => setSent(false)}>Write another review</button>
        </div>
      ) : (
        <form className="gs-rv-form" onSubmit={submit}>
          <h3>Write a review for {productName}</h3>

          <fieldset className="gs-rv-rate">
            <legend>Your rating</legend>
            <div className="gs-rv-rate-stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={n <= rating ? 'on' : ''}
                  onClick={() => setRating(n)}
                  aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  aria-pressed={n === rating}
                >
                  <Star size={26} aria-hidden="true" />
                </button>
              ))}
            </div>
          </fieldset>

          <label>
            Your name
            <input name="name" required maxLength={80} autoComplete="name" placeholder="Enter your name" />
          </label>

          <label>
            Your review
            <textarea name="text" required minLength={10} maxLength={1500} rows={4} placeholder="How was the fragrance? How was the burn and packaging?" />
          </label>

          {/* Hidden spam trap: leave empty. */}
          <div className="gs-rv-trap" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

          {error && <p className="gs-rv-error" role="alert">{error}</p>}

          <button className="button" type="submit" disabled={sending}>{sending ? 'Submitting…' : 'Submit review'}</button>
          <small>Reviews are published after approval. Your email is not collected.</small>
        </form>
      )}
    </div>
  )
}
