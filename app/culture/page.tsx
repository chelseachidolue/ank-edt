import { prisma } from '@/lib/db'
import { ArticleCard } from '@/components/editorial/ArticleCard'
import type { ArticleWithAuthor } from '@/types'

export const metadata = { title: 'Culture' }

export default async function CulturePage() {
  const articles = await prisma.article.findMany({
    where: { status: 'PUBLISHED', category: 'CULTURE' },
    orderBy: { publishedAt: 'desc' },
    include: { author: { select: { id: true, name: true, avatarUrl: true } } },
  })

  return (
    <div className="container-site py-16">
      <div className="mb-12 text-center max-w-xl mx-auto">
        <p className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-gold mb-3">The Edit</p>
        <h1 className="font-display text-display-xl text-obsidian mb-4">Culture</h1>
        <p className="text-sm text-warm-gray leading-relaxed">
          Film, art, books, and the cultural moments shaping the way we see the world.
          The conversation beyond fashion.
        </p>
      </div>

      {articles.length === 0 ? (
        <p className="text-center text-warm-gray py-20">No culture articles yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article as ArticleWithAuthor} variant="default" />
          ))}
        </div>
      )}
    </div>
  )
}
