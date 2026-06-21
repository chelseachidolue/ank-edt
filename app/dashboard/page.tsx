import { redirect } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { formatDate, formatPrice, parseTags, categoryLabel } from '@/lib/utils'

export const metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const session = await getSession()
  if (!session) redirect('/join')

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      wishlistItems: {
        take: 4,
        orderBy: { createdAt: 'desc' },
        include: { product: true },
      },
      savedArticles: {
        take: 4,
        orderBy: { createdAt: 'desc' },
        include: { article: { include: { author: { select: { name: true } } } } },
      },
      newsletter: true,
    },
  })

  if (!user) redirect('/join')

  const recentArticles = await prisma.article.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { publishedAt: 'desc' },
    take: 3,
    include: { author: { select: { name: true } } },
  })

  const firstName = user.name?.split(' ')[0] ?? 'there'
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="container-site py-12">
      {/* Header */}
      <div className="mb-12 pb-10 border-b border-border-warm">
        <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-2">Member Dashboard</p>
        <h1 className="font-display text-display-xl text-obsidian">
          {greeting}, {firstName}.
        </h1>
        <p className="text-warm-gray text-sm mt-2">
          Member since {formatDate(user.createdAt)}
          {user.newsletter?.isActive && (
            <span className="ml-3 text-gold">◆ Newsletter subscriber</span>
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Main content */}
        <div className="lg:col-span-2 space-y-12">

          {/* Recently Saved Articles */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-display-sm text-obsidian">Reading List</h2>
              <Link href="/reading-list" className="text-xs text-warm-gray hover:text-obsidian border-b border-warm-gray/50 pb-0.5 transition-colors">
                View all
              </Link>
            </div>
            {user.savedArticles.length === 0 ? (
              <div className="text-center py-10 border border-dashed border-border-warm">
                <p className="text-sm text-warm-gray mb-3">No saved articles yet</p>
                <Link href="/style" className="text-xs text-obsidian underline">Start reading</Link>
              </div>
            ) : (
              <div className="space-y-5">
                {user.savedArticles.map(({ article }) => (
                  <div key={article.id} className="flex gap-4 items-start group">
                    <Link href={`/editorial/${article.slug}`} className="relative w-20 h-16 flex-shrink-0 overflow-hidden">
                      <Image src={article.coverImage} alt={article.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="80px" />
                    </Link>
                    <div className="flex-1">
                      <span className="text-[0.6rem] font-medium tracking-[0.1em] uppercase text-gold block mb-1">{categoryLabel(article.category)}</span>
                      <Link href={`/editorial/${article.slug}`}>
                        <h3 className="text-sm font-medium text-obsidian group-hover:text-gold transition-colors leading-snug">{article.title}</h3>
                      </Link>
                      <p className="text-xs text-warm-gray mt-1">By {article.author.name} · {article.readTime} min</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* New This Week */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-display-sm text-obsidian">New This Week</h2>
              <Link href="/style" className="text-xs text-warm-gray hover:text-obsidian border-b border-warm-gray/50 pb-0.5 transition-colors">
                Browse all
              </Link>
            </div>
            <div className="space-y-4">
              {recentArticles.map((article) => (
                <div key={article.id} className="flex items-center gap-4 py-3 border-b border-border-warm last:border-0 group">
                  <div className="flex-1">
                    <span className="text-[0.6rem] font-medium tracking-[0.1em] uppercase text-gold">{categoryLabel(article.category)}</span>
                    <Link href={`/editorial/${article.slug}`}>
                      <p className="text-sm text-obsidian group-hover:text-gold transition-colors mt-0.5">{article.title}</p>
                    </Link>
                    <p className="text-xs text-warm-gray mt-0.5">{article.readTime} min · {article.publishedAt ? formatDate(article.publishedAt) : 'Draft'}</p>
                  </div>
                  {article.isMembersOnly && (
                    <span className="text-[0.6rem] uppercase tracking-wide border border-gold/40 text-gold px-2 py-0.5 flex-shrink-0">Members</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Sidebar */}
        <div className="space-y-8">

          {/* Wishlist preview */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl text-obsidian">Wishlist</h2>
              <Link href="/wishlist" className="text-xs text-warm-gray hover:text-obsidian border-b border-warm-gray/50 pb-0.5 transition-colors">
                View all
              </Link>
            </div>
            {user.wishlistItems.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-border-warm">
                <p className="text-sm text-warm-gray mb-2">Your wishlist is empty</p>
                <Link href="/shopping" className="text-xs text-obsidian underline">Shop the edit</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {user.wishlistItems.map(({ product }) => (
                  <div key={product.id} className="group">
                    <Link href={`/api/affiliate/track?productId=${product.id}&redirect=${encodeURIComponent(product.affiliateUrl)}&source=dashboard`}
                      target="_blank" rel="noopener noreferrer sponsored"
                      className="relative aspect-square block overflow-hidden bg-cream-200 mb-2">
                      <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="150px" />
                    </Link>
                    <p className="text-[0.6rem] font-medium tracking-wide uppercase text-warm-gray">{product.brand}</p>
                    <p className="text-xs text-obsidian leading-tight truncate">{product.name}</p>
                    <p className="text-xs font-medium text-obsidian mt-0.5">{formatPrice(product.price, product.currency)}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Newsletter preferences */}
          <section id="newsletter" className="border border-border-warm p-5">
            <p className="text-[0.65rem] font-medium tracking-[0.14em] uppercase text-gold mb-3">Newsletter</p>
            <h3 className="font-display text-xl text-obsidian mb-2">The ANK Edit</h3>
            {user.newsletter?.isActive ? (
              <>
                <p className="text-sm text-warm-gray mb-3 leading-relaxed">
                  You're subscribed to the weekly ANK newsletter.
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {parseTags(user.newsletter.preferences).map((pref) => (
                    <span key={pref} className="text-[0.6rem] font-medium tracking-wide uppercase border border-gold/40 text-gold px-2 py-0.5">
                      {categoryLabel(pref)}
                    </span>
                  ))}
                </div>
                <NewsletterForm subscribed={true} userId={session.user.id} />
              </>
            ) : (
              <>
                <p className="text-sm text-warm-gray mb-4 leading-relaxed">
                  Get the most important fashion, beauty, and lifestyle stories in your inbox every Thursday.
                </p>
                <NewsletterForm subscribed={false} userId={session.user.id} />
              </>
            )}
          </section>

          {/* Quick links */}
          <section className="bg-cream-200 p-5">
            <p className="text-[0.65rem] font-medium tracking-[0.14em] uppercase text-warm-gray mb-4">Quick Links</p>
            <div className="space-y-2">
              {[
                { href: '/wishlist', label: 'My Wishlist' },
                { href: '/reading-list', label: 'Reading List' },
                { href: '/recommendations', label: 'For You' },
                { href: '/shopping', label: 'The Edit' },
              ].map((link) => (
                <Link key={link.href} href={link.href}
                  className="flex items-center justify-between py-2 border-b border-border-warm last:border-0 text-sm text-obsidian hover:text-gold transition-colors">
                  {link.label}
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function NewsletterForm({ subscribed, userId }: { subscribed: boolean; userId: string }) {
  void userId
  return (
    <form action="/api/newsletter" method="POST">
      <input type="hidden" name="_method" value={subscribed ? 'DELETE' : 'POST'} />
      <button
        type="submit"
        className={subscribed
          ? 'text-xs text-warm-gray hover:text-obsidian underline transition-colors'
          : 'btn-outline text-xs w-full'
        }
      >
        {subscribed ? 'Manage preferences' : 'Subscribe to the newsletter'}
      </button>
    </form>
  )
}
