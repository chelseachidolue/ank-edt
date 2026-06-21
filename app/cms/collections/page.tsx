import Link from 'next/link'
import Image from 'next/image'
import { prisma } from '@/lib/db'
import { formatDate, categoryLabel } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

export const metadata = { title: 'Collections — CMS' }

export default async function CMSCollectionsPage() {
  const collections = await prisma.collection.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      curator: { select: { name: true } },
      products: { include: { product: { select: { image: true, name: true } } }, take: 3 },
    },
  })

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display text-obsidian">Collections</h1>
          <p className="text-sm text-warm-gray mt-0.5">{collections.length} collections</p>
        </div>
        <Link href="/cms/collections/new" className="btn-primary text-xs">
          + New Collection
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {collections.map((collection) => (
          <div key={collection.id} className="bg-white border border-border-warm overflow-hidden">
            <div className="relative aspect-[3/2]">
              <Image src={collection.coverImage} alt={collection.title} fill className="object-cover" sizes="400px" />
              <div className="absolute inset-0 bg-obsidian/30" />
              <div className="absolute bottom-3 left-3">
                <Badge variant={collection.isPublished ? 'success' : 'draft'}>
                  {collection.isPublished ? 'Published' : 'Draft'}
                </Badge>
              </div>
            </div>
            <div className="p-5">
              <p className="text-[0.65rem] font-medium tracking-[0.1em] uppercase text-gold mb-1">
                {categoryLabel(collection.category)}
              </p>
              <h3 className="font-display text-lg text-obsidian mb-1">{collection.title}</h3>
              <p className="text-xs text-warm-gray line-clamp-2 mb-3">{collection.description}</p>
              <div className="flex items-center gap-2 mb-3">
                {collection.products.map(({ product }, i) => (
                  <div key={i} className="relative w-8 h-8 overflow-hidden bg-cream-200">
                    <Image src={product.image} alt={product.name} fill className="object-cover" sizes="32px" />
                  </div>
                ))}
                <span className="text-xs text-warm-gray ml-1">
                  {collection.products.length} products
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-warm-gray">
                <span>By {collection.curator.name}</span>
                <span>{formatDate(collection.createdAt)}</span>
              </div>
              <div className="flex gap-2 mt-3 pt-3 border-t border-border-warm">
                <button className="text-xs text-warm-gray hover:text-obsidian transition-colors">Edit</button>
                {collection.isPublished && (
                  <Link href={`/collections/${collection.slug}`} target="_blank"
                    className="text-xs text-warm-gray hover:text-obsidian transition-colors">
                    View ↗
                  </Link>
                )}
                <button className="text-xs text-warm-gray hover:text-obsidian transition-colors ml-auto">
                  {collection.isPublished ? 'Unpublish' : 'Publish'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
