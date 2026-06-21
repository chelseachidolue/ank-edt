import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { slugify } from '@/lib/utils'

export async function GET() {
  const collections = await prisma.collection.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: 'desc' },
    include: {
      curator: { select: { name: true } },
      products: {
        orderBy: { order: 'asc' },
        include: { product: true },
      },
    },
  })
  return NextResponse.json({ collections })
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || !['EDITOR', 'ADMIN'].includes(session.user?.role ?? '')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { title, slug, description, coverImage, category, isPublished, curatorId, productIds } = await req.json()

    const collection = await prisma.collection.create({
      data: {
        title,
        slug: slugify(slug || title),
        description,
        coverImage,
        category,
        isPublished: isPublished ?? false,
        curatorId: curatorId ?? session.user.id,
      },
    })

    if (productIds && productIds.length > 0) {
      await prisma.collectionProduct.createMany({
        data: productIds.map((productId: string, i: number) => ({
          collectionId: collection.id,
          productId,
          order: i,
        })),
      })
    }

    return NextResponse.json(collection, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create collection' }, { status: 500 })
  }
}
