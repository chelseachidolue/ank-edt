import { prisma } from '@/lib/db'
import { ProductCard } from '@/components/shopping/ProductCard'
import { CollectionCard } from '@/components/shopping/CollectionCard'
import type { ProductCard as ProductCardType, CollectionWithProducts } from '@/types'

export const metadata = { title: 'Shopping' }

const CATEGORIES = ['All', 'CLOTHING', 'SHOES', 'BAGS', 'JEWELLERY', 'BEAUTY', 'FRAGRANCE', 'ACCESSORIES', 'HOMEWARES']

export default async function ShoppingPage() {
  const [products, collections] = await Promise.all([
    prisma.product.findMany({
      where: { inStock: true },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.collection.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
      include: {
        curator: { select: { name: true } },
        products: {
          orderBy: { order: 'asc' },
          take: 4,
          include: { product: true },
        },
      },
    }),
  ])

  return (
    <div>
      {/* Hero */}
      <div className="bg-obsidian py-20">
        <div className="container-site text-center">
          <p className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-gold mb-4">Affiliate Picks</p>
          <h1 className="font-display text-display-xl text-cream mb-4">The Shopping Edit</h1>
          <p className="text-cream/60 text-sm max-w-md mx-auto leading-relaxed">
            Editor-curated pieces, affiliate-supported. Every item hand-selected by our team for
            quality, longevity, and considered style.
          </p>
        </div>
      </div>

      {/* Collections */}
      {collections.length > 0 && (
        <section className="container-site py-16">
          <div className="mb-10">
            <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-2">Editor-Curated</p>
            <h2 className="font-display text-display-md text-obsidian">Shopping Collections</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((c) => (
              <CollectionCard key={c.id} collection={c as unknown as CollectionWithProducts} />
            ))}
          </div>
        </section>
      )}

      {/* All Products */}
      <section className="container-site py-8 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-2">The Full Edit</p>
            <h2 className="font-display text-display-md text-obsidian">All Products</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.slice(1).map((cat) => (
              <span key={cat} className="text-[0.65rem] font-medium tracking-[0.1em] uppercase border border-border-warm text-warm-gray px-3 py-1.5 cursor-pointer hover:border-obsidian hover:text-obsidian transition-colors">
                {cat.charAt(0) + cat.slice(1).toLowerCase()}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product as ProductCardType}
              source="shopping"
            />
          ))}
        </div>

        <div className="mt-4 text-xs text-warm-gray-light text-center pt-8 border-t border-border-warm">
          ANK Editorial may earn a commission from purchases made through affiliate links on this page.
          This does not influence our editorial independence.
        </div>
      </section>
    </div>
  )
}
