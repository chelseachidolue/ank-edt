import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session || !['EDITOR', 'ADMIN'].includes(session.user?.role ?? '')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const data = await req.json()
    const { title, slug, excerpt, content, coverImage, coverAlt, category, tags, status, isMembersOnly, readTime, publishedAt } = data

    const article = await prisma.article.update({
      where: { id: params.id },
      data: {
        title,
        slug,
        excerpt,
        content,
        coverImage,
        coverAlt,
        category,
        tags,
        status,
        isMembersOnly,
        readTime,
        publishedAt: publishedAt ? new Date(publishedAt) : undefined,
      },
    })

    return NextResponse.json(article)
  } catch {
    return NextResponse.json({ error: 'Failed to update article' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session || session.user?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  await prisma.article.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}
