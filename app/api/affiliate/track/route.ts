import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const productId = searchParams.get('productId')
  const redirect = searchParams.get('redirect')
  const source = searchParams.get('source')

  if (!productId || !redirect) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 })
  }

  // Validate redirect URL is external (security: prevent open redirect to internal routes)
  try {
    const url = new URL(redirect)
    if (url.hostname === 'localhost' || url.hostname === '') {
      return NextResponse.json({ error: 'Invalid redirect' }, { status: 400 })
    }
  } catch {
    return NextResponse.json({ error: 'Invalid redirect URL' }, { status: 400 })
  }

  // Fire-and-forget click tracking
  const session = await getSession()
  prisma.affiliateClick.create({
    data: {
      productId,
      userId: session?.user?.id ?? null,
      source: source ?? null,
    },
  }).catch(() => {/* non-blocking */})

  return NextResponse.redirect(redirect)
}
