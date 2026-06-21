import Link from 'next/link'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { formatDate, categoryLabel } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

export default async function CMSDashboardPage() {
  const session = await getSession()

  const [articleCount, draftCount, productCount, collectionCount, totalClicks, recentArticles] = await Promise.all([
    prisma.article.count({ where: { status: 'PUBLISHED' } }),
    prisma.article.count({ where: { status: 'DRAFT' } }),
    prisma.product.count(),
    prisma.collection.count({ where: { isPublished: true } }),
    prisma.affiliateClick.count(),
    prisma.article.findMany({
      orderBy: { updatedAt: 'desc' },
      take: 8,
      include: { author: { select: { name: true } } },
    }),
  ])

  const stats = [
    { label: 'Published Articles', value: articleCount, href: '/cms/articles', icon: '📄' },
    { label: 'Drafts', value: draftCount, href: '/cms/articles?status=DRAFT', icon: '✏️' },
    { label: 'Products', value: productCount, href: '/cms/products', icon: '🛍️' },
    { label: 'Collections', value: collectionCount, href: '/cms/collections', icon: '✨' },
    { label: 'Affiliate Clicks', value: totalClicks, href: '#', icon: '🔗' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-display text-obsidian">
          Welcome back, {session?.user?.name?.split(' ')[0]}.
        </h1>
        <p className="text-sm text-warm-gray mt-1">Here's what's happening at ANK Editorial.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}
            className="bg-white border border-border-warm p-5 hover:border-obsidian transition-colors">
            <p className="text-2xl mb-2">{stat.icon}</p>
            <p className="text-2xl font-display font-medium text-obsidian">{stat.value}</p>
            <p className="text-xs text-warm-gray mt-1">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3 mb-10">
        <Link href="/cms/articles/new" className="btn-primary text-xs py-2.5 px-5">
          + New Article
        </Link>
        <Link href="/cms/products/new" className="btn-outline text-xs py-2.5 px-5">
          + Add Product
        </Link>
        <Link href="/cms/collections/new" className="btn-outline text-xs py-2.5 px-5">
          + New Collection
        </Link>
      </div>

      {/* Recent articles */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl text-obsidian">Recent Articles</h2>
          <Link href="/cms/articles" className="text-xs text-warm-gray hover:text-obsidian transition-colors">
            View all →
          </Link>
        </div>
        <div className="bg-white border border-border-warm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-warm">
                <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3">Title</th>
                <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3 hidden md:table-cell">Category</th>
                <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3 hidden lg:table-cell">Author</th>
                <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3">Status</th>
                <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3 hidden lg:table-cell">Updated</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {recentArticles.map((article) => (
                <tr key={article.id} className="border-b border-border-warm last:border-0 hover:bg-cream transition-colors">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-obsidian line-clamp-1">{article.title}</p>
                    {article.isMembersOnly && (
                      <span className="text-[0.6rem] text-gold">Members only</span>
                    )}
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <span className="text-xs text-warm-gray">{categoryLabel(article.category)}</span>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <span className="text-xs text-warm-gray">{article.author.name}</span>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={
                      article.status === 'PUBLISHED' ? 'success' :
                      article.status === 'DRAFT' ? 'draft' : 'default'
                    }>
                      {article.status.toLowerCase()}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <span className="text-xs text-warm-gray">{formatDate(article.updatedAt)}</span>
                  </td>
                  <td className="px-5 py-4">
                    <Link href={`/cms/articles/${article.id}`}
                      className="text-xs text-warm-gray hover:text-obsidian transition-colors">
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
