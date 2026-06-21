import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session) {
    return NextResponse.redirect(new URL('/join', req.url))
  }

  try {
    await prisma.savedArticle.upsert({
      where: { userId_articleId: { userId: session.user.id, articleId: params.id } },
      update: {},
      create: { userId: session.user.id, articleId: params.id },
    })
    return NextResponse.redirect(new URL(`/reading-list`, req.url))
  } catch {
    return NextResponse.json({ error: 'Failed to save article' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await prisma.savedArticle.deleteMany({
    where: { userId: session.user.id, articleId: params.id },
  })
  return NextResponse.json({ success: true })
}
