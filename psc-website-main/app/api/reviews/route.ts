import { createHash } from 'crypto'
import { NextResponse } from 'next/server'
import { getClient } from '@/lib/mongodb'
import { getGoshrutiProduct } from '@/lib/goshruti-products'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Reviews live in MongoDB: database "psc", collection "reviews".
// New reviews are saved with approved:false and only show on the site after you set approved:true
// (MongoDB Atlas > Browse Collections > psc > reviews > edit the document).

const MAX_PENDING_PER_HOUR = 3

export async function GET(request: Request) {
  try {
    const slug = new URL(request.url).searchParams.get('slug') || ''
    if (!getGoshrutiProduct(slug)) {
      return NextResponse.json({ success: false, message: 'Unknown product.' }, { status: 400 })
    }

    const client = await getClient()
    const docs = await client
      .db('psc')
      .collection('reviews')
      .find({ slug, approved: true })
      .sort({ createdAt: -1 })
      .limit(50)
      .project({ _id: 0, name: 1, rating: 1, text: 1, createdAt: 1 })
      .toArray()

    const count = docs.length
    const average = count ? docs.reduce((sum, d) => sum + Number(d.rating || 0), 0) / count : 0

    return NextResponse.json(
      { success: true, count, average: Math.round(average * 10) / 10, reviews: docs },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (err) {
    console.error('Reviews GET error:', err)
    return NextResponse.json({ success: false, message: 'Could not load reviews.' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Hidden "website" field: real people leave it empty, spam bots fill it in. Pretend success.
    if (String(body.website || '').trim()) return NextResponse.json({ success: true })

    const slug = String(body.slug || '')
    const name = String(body.name || '').trim()
    const text = String(body.text || '').trim()
    const rating = Number(body.rating)

    if (
      !getGoshrutiProduct(slug) ||
      !name ||
      name.length > 80 ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5 ||
      text.length < 10 ||
      text.length > 1500
    ) {
      return NextResponse.json(
        { success: false, message: 'Please check your review: name, a 1 to 5 rating, and at least 10 characters of text.' },
        { status: 400 }
      )
    }

    // Light spam limit: a hashed IP, max 3 reviews per hour. The raw IP is never stored.
    const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
    const ipHash = createHash('sha256').update(ip).digest('hex')

    const client = await getClient()
    const col = client.db('psc').collection('reviews')

    const recent = await col.countDocuments({
      ipHash,
      createdAt: { $gte: new Date(Date.now() - 60 * 60 * 1000) },
    })
    if (recent >= MAX_PENDING_PER_HOUR) {
      return NextResponse.json(
        { success: false, message: 'You have sent a few reviews already. Please try again later.' },
        { status: 429 }
      )
    }

    await col.insertOne({ slug, name, rating, text, approved: false, ipHash, createdAt: new Date() })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Reviews POST error:', err)
    return NextResponse.json(
      { success: false, message: "We couldn't save your review. Please try again." },
      { status: 500 }
    )
  }
}
