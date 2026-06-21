import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function POST(req: NextRequest) {
  const session = await getSession()

  // Handle public newsletter signup (no auth required)
  const body = await req.json().catch(() => ({}))
  const email = body.email ?? session?.user?.email

  if (!email) {
    return NextResponse.json({ error: 'Email required' }, { status: 400 })
  }

  try {
    if (session) {
      await prisma.newsletterSubscription.upsert({
        where: { userId: session.user.id },
        update: { isActive: true },
        create: {
          userId: session.user.id,
          email,
          preferences: JSON.stringify(['STYLE', 'BEAUTY', 'LIFESTYLE']),
        },
      })
    }

    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 })
  }
}

export async function DELETE() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await prisma.newsletterSubscription.updateMany({
    where: { userId: session.user.id },
    data: { isActive: false },
  })

  return NextResponse.json({ success: true })
}
