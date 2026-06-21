import { notFound } from 'next/navigation'
import Image from 'next/image'
import { prisma } from '@/lib/db'
import { formatDate, categoryLabel } from '@/lib/utils'
import { ProductCard } from '@/components/shopping/ProductCard'
import type { ProductCard as ProductCardType } from '@/types'

interface PageProps {
  params: { slug: string }
}

export async function generateMetadata({ params }: PageProps) {
  const collection = await prisma.collection.findUnique({ where: { slug: params.slug } })
  if (!collection) return {}
  return { title: collection.title, description: collection.description }
}

export default async function CollectionPage({ params }: PageProps) {
  const collection = await prisma.collection.findUnique({
    where: { slug: params.slug, isPublished: true },
    include: {
      curator: { select: { name: true, avatarUrl: true, bio: true } },
      products: {
        orderBy: { order: 'asc' },
        include: { product: true },
      },
    },
  })

  if (!collection) notFound()

  return (
    <div>
      {/* Hero */}
      <div className="relative h-[45vh] min-h-[320px] overflow-hidden">
        <Image
          src={collection.coverImage}
          alt={collection.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container-site pb-10">
          <span className="category-pill text-gold-light mb-3 block">
            {categoryLabel(collection.category)} Collection
          </span>
          <h1 className="font-display text-display-xl text-cream font-editorial">{collection.title}</h1>
        </div>
      </div>

      <div className="container-site py-12">
        {/* Description + Curator */}
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-12 pb-10 border-b border-border-warm">
          <div className="max-w-xl">
            <p className="text-base text-warm-gray leading-relaxed">{collection.description}</p>
            <p className="text-xs text-warm-gray-light mt-4">
              {collection.products.length} pieces · Published {formatDate(collection.createdAt)}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            {collection.curator.avatarUrl && (
              <Image
                src={collection.curator.avatarUrl}
                alt={collection.curator.name ?? ''}
                width={44}
                height={44}
                className="rounded-full object-cover"
              />
            )}
            <div>
              <p className="text-[0.65rem] font-medium tracking-[0.1em] uppercase text-gold">Curated by</p>
              <p className="text-sm font-medium text-obsidian">{collection.curator.name}</p>
            </div>
          </div>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
          {collection.products.map(({ product }) => (
            <ProductCard
              key={product.id}
              product={product as ProductCardType}
              source={`collection-${collection.slug}`}
            />
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-border-warm text-xs text-warm-gray-light text-center">
          ANK Editorial may earn commission on purchases made through the links in this collection.
        </div>
      </div>
    </div>
  )
}
