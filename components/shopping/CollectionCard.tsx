import Link from 'next/link'
import Image from 'next/image'
import { categoryLabel } from '@/lib/utils'

interface CollectionCardProps {
  collection: {
    title: string
    slug: string
    description: string
    coverImage: string
    category: string
    curator: { name: string | null }
    products?: Array<{ product: { image: string; name: string } }>
  }
}

export function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <article className="group">
      <Link href={`/collections/${collection.slug}`} className="block relative aspect-[3/2] overflow-hidden mb-5">
        <Image
          src={collection.coverImage}
          alt={collection.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-obsidian/30 group-hover:bg-obsidian/20 transition-colors" />
        <div className="absolute bottom-5 left-5">
          <span className="text-[0.65rem] tracking-[0.14em] uppercase text-gold-light font-medium">
            {categoryLabel(collection.category)}
          </span>
        </div>
        {/* Mini product grid overlay */}
        {collection.products && collection.products.length > 0 && (
          <div className="absolute top-4 right-4 flex gap-1">
            {collection.products.slice(0, 3).map((cp, i) => (
              <div key={i} className="w-10 h-10 relative overflow-hidden border-2 border-white/70">
                <Image src={cp.product.image} alt={cp.product.name} fill className="object-cover" sizes="40px" />
              </div>
            ))}
            {(collection.products.length > 3) && (
              <div className="w-10 h-10 bg-obsidian/70 border-2 border-white/70 flex items-center justify-center">
                <span className="text-white text-[0.6rem] font-medium">+{collection.products.length - 3}</span>
              </div>
            )}
          </div>
        )}
      </Link>
      <span className="category-pill mb-2 block">{categoryLabel(collection.category)}</span>
      <Link href={`/collections/${collection.slug}`}>
        <h2 className="font-display text-display-sm text-obsidian group-hover:text-gold transition-colors mb-2">
          {collection.title}
        </h2>
      </Link>
      <p className="text-sm text-warm-gray leading-relaxed line-clamp-2 mb-3">{collection.description}</p>
      <p className="text-xs text-warm-gray">
        Curated by {collection.curator.name}
        {collection.products && <span className="ml-2 text-warm-gray-lighter">· {collection.products.length} pieces</span>}
      </p>
    </article>
  )
}
