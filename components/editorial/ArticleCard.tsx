import Link from 'next/link'
import Image from 'next/image'
import { formatDate, categoryLabel } from '@/lib/utils'

interface ArticleCardProps {
  article: {
    title: string
    slug: string
    excerpt: string
    coverImage: string
    coverAlt: string
    category: string
    readTime: number
    publishedAt: Date | null
    isMembersOnly: boolean
    author: { name: string | null }
  }
  variant?: 'default' | 'hero' | 'horizontal' | 'compact'
}

export function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
  if (variant === 'hero') {
    return (
      <article className="group relative h-[70vh] min-h-[520px] overflow-hidden">
        <Image
          src={article.coverImage}
          alt={article.coverAlt || article.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="category-pill">{categoryLabel(article.category)}</span>
              {article.isMembersOnly && (
                <span className="text-[0.65rem] tracking-[0.1em] uppercase text-gold-light border border-gold/40 px-2 py-0.5">
                  Members
                </span>
              )}
            </div>
            <Link href={`/editorial/${article.slug}`}>
              <h1 className="font-display text-display-lg md:text-display-xl text-cream mb-4 font-editorial text-balance leading-tight hover:text-gold-light transition-colors">
                {article.title}
              </h1>
            </Link>
            <p className="text-cream/80 text-base leading-relaxed mb-5 max-w-xl hidden sm:block">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-4 text-xs text-cream/60 tracking-wide">
              <span>By {article.author.name}</span>
              <span>·</span>
              {article.publishedAt && <span>{formatDate(article.publishedAt)}</span>}
              <span>·</span>
              <span>{article.readTime} min read</span>
            </div>
          </div>
        </div>
      </article>
    )
  }

  if (variant === 'horizontal') {
    return (
      <article className="group flex gap-5 items-start">
        <Link href={`/editorial/${article.slug}`} className="relative w-32 h-24 flex-shrink-0 overflow-hidden">
          <Image
            src={article.coverImage}
            alt={article.coverAlt || article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="128px"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <span className="category-pill mb-2 block">{categoryLabel(article.category)}</span>
          <Link href={`/editorial/${article.slug}`}>
            <h3 className="font-display text-lg leading-snug text-obsidian group-hover:text-gold transition-colors line-clamp-2">
              {article.title}
            </h3>
          </Link>
          <p className="text-xs text-warm-gray mt-1.5">
            {article.readTime} min · {article.publishedAt ? formatDate(article.publishedAt) : 'Draft'}
          </p>
        </div>
      </article>
    )
  }

  if (variant === 'compact') {
    return (
      <article className="group border-b border-border-warm pb-5 last:border-0">
        <span className="category-pill mb-2 block">{categoryLabel(article.category)}</span>
        <Link href={`/editorial/${article.slug}`}>
          <h3 className="font-display text-xl leading-snug text-obsidian group-hover:text-gold transition-colors">
            {article.title}
          </h3>
        </Link>
        <p className="text-xs text-warm-gray mt-2">{article.readTime} min read</p>
      </article>
    )
  }

  // Default card
  return (
    <article className="group">
      <Link href={`/editorial/${article.slug}`} className="block relative aspect-[4/3] overflow-hidden mb-5">
        <Image
          src={article.coverImage}
          alt={article.coverAlt || article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {article.isMembersOnly && (
          <div className="absolute top-3 right-3 text-[0.6rem] tracking-[0.1em] uppercase bg-obsidian text-gold px-2 py-1">
            Members
          </div>
        )}
      </Link>
      <div>
        <div className="flex items-center gap-3 mb-3">
          <span className="category-pill">{categoryLabel(article.category)}</span>
          <span className="text-xs text-warm-gray-light">·</span>
          <span className="text-xs text-warm-gray">{article.readTime} min</span>
        </div>
        <Link href={`/editorial/${article.slug}`}>
          <h2 className="font-display text-display-sm leading-tight text-obsidian group-hover:text-gold transition-colors mb-3 font-editorial">
            {article.title}
          </h2>
        </Link>
        <p className="text-sm text-warm-gray leading-relaxed line-clamp-2 mb-4">{article.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-warm-gray">
          <span>By {article.author.name}</span>
          {article.publishedAt && <span>{formatDate(article.publishedAt)}</span>}
        </div>
      </div>
    </article>
  )
}
