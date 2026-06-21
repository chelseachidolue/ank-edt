import { redirect } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { formatDate, categoryLabel } from '@/lib/utils'

export const metadata = { title: 'Reading List' }

export default async function ReadingListPage() {
  const session = await getSession()
  if (!session) redirect('/join?from=/reading-list')

  const savedArticles = await prisma.savedArticle.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      article: {
        include: { author: { select: { name: true } } },
      },
    },
  })

  return (
    <div className="container-site py-12">
      <div className="mb-10 pb-8 border-b border-border-warm">
        <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-2">Member</p>
        <h1 className="font-display text-display-xl text-obsidian">Reading List</h1>
        <p className="text-warm-gray text-sm mt-2">{savedArticles.length} saved {savedArticles.length === 1 ? 'article' : 'articles'}</p>
      </div>

      {savedArticles.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center border border-border-warm">
            <svg className="w-6 h-6 text-warm-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </div>
          <h2 className="font-display text-display-sm text-obsidian mb-3">Your reading list is empty</h2>
          <p className="text-sm text-warm-gray mb-8 max-w-xs mx-auto">
            Save articles as you browse and build your reading list here.
          </p>
          <Link href="/style" className="btn-primary text-sm">Browse the Edit</Link>
        </div>
      ) : (
        <div className="max-w-2xl">
          {savedArticles.map(({ article, createdAt }) => (
            <div key={article.id} className="flex gap-5 py-6 border-b border-border-warm last:border-0 group">
              <Link href={`/editorial/${article.slug}`} className="relative w-28 h-20 flex-shrink-0 overflow-hidden">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="112px"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="category-pill">{categoryLabel(article.category)}</span>
                  {article.isMembersOnly && (
                    <span className="text-[0.6rem] uppercase tracking-wide border border-gold/40 text-gold px-1.5 py-0.5">Members</span>
                  )}
                </div>
                <Link href={`/editorial/${article.slug}`}>
                  <h3 className="font-display text-lg text-obsidian group-hover:text-gold transition-colors leading-snug mb-2">
                    {article.title}
                  </h3>
                </Link>
                <p className="text-xs text-warm-gray line-clamp-1 mb-2">{article.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-warm-gray-light">
                  <span>By {article.author.name}</span>
                  <span>·</span>
                  <span>{article.readTime} min read</span>
                  <span>·</span>
                  <span>Saved {formatDate(createdAt)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
