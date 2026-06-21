import Link from 'next/link'
import { prisma } from '@/lib/db'
import { ArticleCard } from '@/components/editorial/ArticleCard'
import { ProductCard } from '@/components/shopping/ProductCard'
import { CollectionCard } from '@/components/shopping/CollectionCard'
import type { ArticleWithAuthor, ProductCard as ProductCardType, CollectionWithProducts } from '@/types'

async function getData() {
  const [featuredArticle, articles, products, collections] = await Promise.all([
    prisma.article.findFirst({
      where: { status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
      include: { author: { select: { name: true, avatarUrl: true, id: true } } },
    }),
    prisma.article.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
      skip: 1,
      take: 6,
      include: { author: { select: { name: true, avatarUrl: true, id: true } } },
    }),
    prisma.product.findMany({
      where: { inStock: true },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
    prisma.collection.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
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
  return { featuredArticle, articles, products, collections }
}

export default async function HomePage() {
  const { featuredArticle, articles, products, collections } = await getData()

  return (
    <>
      {/* Hero — Featured Article */}
      {featuredArticle && (
        <ArticleCard
          article={featuredArticle as ArticleWithAuthor}
          variant="hero"
        />
      )}

      {/* Editorial Grid */}
      <section className="container-site py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-1">From the Edit</p>
            <h2 className="font-display text-display-md text-obsidian">Latest Stories</h2>
          </div>
          <div className="hidden sm:flex gap-4">
            {['Style', 'Beauty', 'Lifestyle', 'Culture'].map((cat) => (
              <Link
                key={cat}
                href={`/${cat.toLowerCase()}`}
                className="text-[0.65rem] font-medium tracking-[0.12em] uppercase text-warm-gray hover:text-obsidian border-b border-transparent hover:border-obsidian pb-0.5 transition-all"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article as ArticleWithAuthor} variant="default" />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/style" className="btn-outline text-xs">
            Read More Stories
          </Link>
        </div>
      </section>

      {/* Gold divider */}
      <div className="container-site">
        <div className="divider-gold" />
      </div>

      {/* The Edit — Shopping */}
      <section className="container-site py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-1">Affiliate Picks</p>
            <h2 className="font-display text-display-md text-obsidian">The Edit</h2>
          </div>
          <Link href="/shopping" className="text-[0.65rem] font-medium tracking-[0.12em] uppercase text-warm-gray hover:text-obsidian border-b border-warm-gray/50 hover:border-obsidian pb-0.5 transition-all">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product as ProductCardType}
              source="homepage"
            />
          ))}
        </div>
      </section>

      {/* Gold divider */}
      <div className="container-site">
        <div className="divider-gold" />
      </div>

      {/* Collections */}
      {collections.length > 0 && (
        <section className="container-site py-16">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-1">Editor-Curated</p>
              <h2 className="font-display text-display-md text-obsidian">Shopping Collections</h2>
            </div>
            <Link href="/shopping" className="text-[0.65rem] font-medium tracking-[0.12em] uppercase text-warm-gray hover:text-obsidian border-b border-warm-gray/50 pb-0.5 transition-all">
              All Collections
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection as unknown as CollectionWithProducts} />
            ))}
          </div>
        </section>
      )}

      {/* Membership CTA */}
      <section className="bg-obsidian">
        <div className="container-site py-24">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-gold mb-5">Free Membership</p>
            <h2 className="font-display text-display-xl text-cream mb-6 font-editorial">
              The Edit You Live In
            </h2>
            <p className="text-cream/70 text-base leading-relaxed mb-10 max-w-lg mx-auto">
              Join free for unlimited access to every article, curated shopping collections, your personal wishlist,
              and our weekly newsletter — the most considered briefing in fashion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/join" className="btn-gold text-sm">
                Join ANK Free
              </Link>
              <Link href="/style" className="inline-flex items-center justify-center px-6 py-3 border border-white/30 text-cream text-sm font-medium tracking-wide hover:border-white/60 transition-colors">
                Browse the Edit
              </Link>
            </div>
            <div className="mt-10 flex items-center justify-center gap-8 text-xs text-cream/40 tracking-wide">
              <span>Free forever</span>
              <span className="text-gold">◆</span>
              <span>No credit card</span>
              <span className="text-gold">◆</span>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
