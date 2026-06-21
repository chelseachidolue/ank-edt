import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { ArticleCard } from '@/components/editorial/ArticleCard'
import { ProductCard } from '@/components/shopping/ProductCard'
import type { ArticleWithAuthor, ProductCard as ProductCardType } from '@/types'

export const metadata = { title: 'For You' }

async function getRecommendations(userId: string) {
  // Get user's category preferences from wishlist and saved articles
  const [wishlistItems, savedArticles] = await Promise.all([
    prisma.wishlistItem.findMany({
      where: { userId },
      include: { product: { select: { category: true } } },
    }),
    prisma.savedArticle.findMany({
      where: { userId },
      include: { article: { select: { category: true } } },
    }),
  ])

  // Tally category preferences
  const categoryScores: Record<string, number> = {}
  wishlistItems.forEach(({ product }) => {
    const cat = product.category
    categoryScores[cat] = (categoryScores[cat] ?? 0) + 2
  })
  savedArticles.forEach(({ article }) => {
    const cat = article.category
    categoryScores[cat] = (categoryScores[cat] ?? 0) + 1
  })

  const topCategories = Object.entries(categoryScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([cat]) => cat)

  // Product map: ARTICLE categories → PRODUCT categories
  const categoryMap: Record<string, string[]> = {
    STYLE: ['CLOTHING', 'SHOES', 'BAGS', 'ACCESSORIES'],
    BEAUTY: ['BEAUTY', 'FRAGRANCE'],
    LIFESTYLE: ['HOMEWARES', 'ACCESSORIES'],
    CULTURE: ['BOOKS'],
    SHOPPING: ['CLOTHING', 'JEWELLERY'],
  }

  const productCats = topCategories.flatMap((c) => categoryMap[c] ?? [c])

  const [articles, products] = await Promise.all([
    prisma.article.findMany({
      where: {
        status: 'PUBLISHED',
        category: topCategories.length > 0 ? { in: topCategories } : undefined,
      },
      orderBy: { publishedAt: 'desc' },
      take: 6,
      include: { author: { select: { id: true, name: true, avatarUrl: true } } },
    }),
    prisma.product.findMany({
      where: {
        inStock: true,
        category: productCats.length > 0 ? { in: productCats } : undefined,
      },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
  ])

  return { articles, products, topCategories, hasHistory: wishlistItems.length + savedArticles.length > 0 }
}

export default async function RecommendationsPage() {
  const session = await getSession()
  if (!session) redirect('/join?from=/recommendations')

  const { articles, products, topCategories, hasHistory } = await getRecommendations(session.user.id)
  const firstName = session.user.name?.split(' ')[0] ?? 'there'

  return (
    <div className="container-site py-12">
      <div className="mb-10 pb-8 border-b border-border-warm">
        <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-2">Personalised</p>
        <h1 className="font-display text-display-xl text-obsidian">For You, {firstName}</h1>
        {hasHistory ? (
          <p className="text-warm-gray text-sm mt-2">
            Based on your wishlist and reading history.
            {topCategories.length > 0 && (
              <span className="ml-2">
                Your interests: {topCategories.map((c) => c.charAt(0) + c.slice(1).toLowerCase()).join(', ')}.
              </span>
            )}
          </p>
        ) : (
          <p className="text-warm-gray text-sm mt-2">
            Save articles and wishlist products to get personalised recommendations.
            For now, here's what we think you'll love.
          </p>
        )}
      </div>

      {/* Recommended Articles */}
      {articles.length > 0 && (
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-1">Recommended Reading</p>
              <h2 className="font-display text-display-md text-obsidian">Stories for You</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article as ArticleWithAuthor} variant="default" />
            ))}
          </div>
        </section>
      )}

      <div className="divider-gold mb-16" />

      {/* Recommended Products */}
      {products.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-1">Picked for You</p>
              <h2 className="font-display text-display-md text-obsidian">Your Edit</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product as ProductCardType}
                source="recommendations"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
