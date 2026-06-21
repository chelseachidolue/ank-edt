import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/auth'
import { formatDate, categoryLabel, parseTags } from '@/lib/utils'
import { SoftPaywall } from '@/components/auth/SoftPaywall'
import { ProductCard } from '@/components/shopping/ProductCard'
import { ArticleCard } from '@/components/editorial/ArticleCard'
import type { ArticleWithAuthor, ProductCard as ProductCardType } from '@/types'

interface PageProps {
  params: { slug: string }
}

async function getArticle(slug: string) {
  return prisma.article.findUnique({
    where: { slug, status: 'PUBLISHED' },
    include: {
      author: { select: { id: true, name: true, avatarUrl: true, bio: true } },
      products: { include: { product: true } },
    },
  })
}

function renderContent(content: string, truncate: boolean) {
  // Convert markdown-like content to HTML
  const paragraphs = content.split('\n\n').filter(Boolean)
  const displayed = truncate ? paragraphs.slice(0, 3) : paragraphs

  return displayed.map((para, i) => {
    if (para.startsWith('## ')) {
      return <h2 key={i}>{para.replace('## ', '')}</h2>
    }
    if (para.startsWith('### ')) {
      return <h3 key={i}>{para.replace('### ', '')}</h3>
    }
    // Handle bold text within paragraphs
    const parts = para.split(/(\*\*[^*]+\*\*)/g)
    return (
      <p key={i}>
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={j}>{part.slice(2, -2)}</strong>
          }
          if (part.startsWith('*') && part.endsWith('*')) {
            return <em key={j}>{part.slice(1, -1)}</em>
          }
          return part
        })}
      </p>
    )
  })
}

export async function generateMetadata({ params }: PageProps) {
  const article = await getArticle(params.slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.coverImage }],
    },
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const [article, session] = await Promise.all([
    getArticle(params.slug),
    getSession(),
  ])

  if (!article) notFound()

  const isMember = !!session
  const showFull = isMember || !article.isMembersOnly

  const related = await prisma.article.findMany({
    where: {
      status: 'PUBLISHED',
      category: article.category,
      slug: { not: article.slug },
    },
    take: 3,
    orderBy: { publishedAt: 'desc' },
    include: { author: { select: { id: true, name: true, avatarUrl: true } } },
  })

  const tags = parseTags(article.tags)

  return (
    <div>
      {/* Article Hero */}
      <div className="relative h-[55vh] min-h-[380px] overflow-hidden">
        <Image
          src={article.coverImage}
          alt={article.coverAlt || article.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-obsidian/10 to-transparent" />
      </div>

      {/* Article Header */}
      <div className="container-site">
        <div className="max-w-editorial mx-auto pt-12 pb-8">
          <div className="flex items-center gap-3 mb-5">
            <Link href={`/${article.category.toLowerCase()}`} className="category-pill hover:text-gold-dark transition-colors">
              {categoryLabel(article.category)}
            </Link>
            {article.isMembersOnly && !isMember && (
              <span className="text-[0.65rem] tracking-[0.1em] uppercase text-gold border border-gold/40 px-2 py-0.5">
                Members
              </span>
            )}
          </div>

          <h1 className="font-display text-display-xl md:text-display-2xl text-obsidian font-editorial text-balance leading-tight mb-6">
            {article.title}
          </h1>

          <p className="text-lg text-warm-gray leading-relaxed mb-8 font-sans">
            {article.excerpt}
          </p>

          {/* Author & meta */}
          <div className="flex items-center justify-between py-5 border-y border-border-warm">
            <div className="flex items-center gap-3">
              {article.author.avatarUrl && (
                <Image
                  src={article.author.avatarUrl}
                  alt={article.author.name ?? ''}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                />
              )}
              <div>
                <p className="text-sm font-medium text-obsidian">{article.author.name}</p>
                <p className="text-xs text-warm-gray">
                  {article.publishedAt ? formatDate(article.publishedAt) : 'Draft'} · {article.readTime} min read
                </p>
              </div>
            </div>

            {/* Save button for members */}
            {isMember && (
              <SaveArticleButton articleId={article.id} />
            )}
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-editorial mx-auto">
          <div className="article-body">
            {renderContent(article.content, !showFull)}
          </div>

          {/* Soft paywall for members-only content */}
          {!showFull && <SoftPaywall articleSlug={article.slug} />}

          {/* Featured Products (members only or after reading) */}
          {showFull && article.products.length > 0 && (
            <div className="mt-14 pt-10 border-t border-border-warm">
              <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-2">Shop the Story</p>
              <h3 className="font-display text-display-sm text-obsidian mb-8">Pieces Featured in This Article</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {article.products.map(({ product }) => (
                  <ProductCard
                    key={product.id}
                    product={product as ProductCardType}
                    source={article.slug}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {showFull && tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-border-warm">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="text-xs border border-border-warm px-3 py-1.5 text-warm-gray hover:border-obsidian hover:text-obsidian transition-colors cursor-pointer">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Author bio */}
          {showFull && article.author.bio && (
            <div className="mt-10 p-6 bg-cream-200 flex items-start gap-4">
              {article.author.avatarUrl && (
                <Image
                  src={article.author.avatarUrl}
                  alt={article.author.name ?? ''}
                  width={56}
                  height={56}
                  className="rounded-full object-cover flex-shrink-0"
                />
              )}
              <div>
                <p className="text-[0.65rem] font-medium tracking-[0.12em] uppercase text-gold mb-1">About the Author</p>
                <p className="text-sm font-medium text-obsidian mb-1">{article.author.name}</p>
                <p className="text-sm text-warm-gray leading-relaxed">{article.author.bio}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="container-site mt-20 pt-12 border-t border-border-warm pb-16">
          <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-2">Continue Reading</p>
          <h3 className="font-display text-display-md text-obsidian mb-10">More from {categoryLabel(article.category)}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a as ArticleWithAuthor} variant="default" />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

// Client component for save button
function SaveArticleButton({ articleId }: { articleId: string }) {
  // This is a server component rendering a client-side interactive element
  // Using a form action approach for simplicity
  return (
    <form action={`/api/articles/${articleId}/save`} method="POST">
      <button
        type="submit"
        className="flex items-center gap-2 text-xs text-warm-gray hover:text-obsidian transition-colors border border-border-warm hover:border-obsidian px-3 py-2"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
        Save
      </button>
    </form>
  )
}
