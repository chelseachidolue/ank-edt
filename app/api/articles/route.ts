import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { slugify } from '@/lib/utils'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const status = searchParams.get('status') ?? 'PUBLISHED'
  const limit = parseInt(searchParams.get('limit') ?? '10')

  const articles = await prisma.article.findMany({
    where: {
      status,
      ...(category ? { category } : {}),
    },
    orderBy: { publishedAt: 'desc' },
    take: limit,
    include: { author: { select: { id: true, name: true, avatarUrl: true } } },
  })

  return NextResponse.json({ articles })
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['EDITOR', 'ADMIN'].includes(session.user?.role ?? '')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const data = await req.json()
    const { title, slug, excerpt, content, coverImage, coverAlt, category, tags, status, isMembersOnly, readTime, authorId, publishedAt } = data

    if (!title || !slug || !excerpt || !content || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const article = await prisma.article.create({
      data: {
        title,
        slug: slugify(slug),
        excerpt,
        content,
        coverImage: coverImage ?? '',
        coverAlt: coverAlt ?? '',
        category,
        tags: tags ?? '[]',
        status: status ?? 'DRAFT',
        isMembersOnly: isMembersOnly ?? false,
        readTime: readTime ?? 5,
        authorId: authorId ?? session.user.id,
        publishedAt: publishedAt ? new Date(publishedAt) : null,
      },
    })

    return NextResponse.json(article, { status: 201 })
  } catch (err: unknown) {
    if (err instanceof Error && err.message.includes('Unique constraint')) {
      return NextResponse.json({ error: 'A article with this slug already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Failed to create article' }, { status: 500 })
  }
}
