import Link from 'next/link'
import { prisma } from '@/lib/db'
import { formatDate, categoryLabel } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

export const metadata = { title: 'Articles — CMS' }

export default async function CMSArticlesPage({
  searchParams,
}: {
  searchParams: { status?: string; category?: string }
}) {
  const where: { status?: string; category?: string } = {}
  if (searchParams.status) where.status = searchParams.status
  if (searchParams.category) where.category = searchParams.category

  const articles = await prisma.article.findMany({
    where,
    orderBy: { updatedAt: 'desc' },
    include: { author: { select: { name: true } } },
  })

  const statusOptions = ['All', 'PUBLISHED', 'DRAFT', 'ARCHIVED']
  const categoryOptions = ['All', 'STYLE', 'BEAUTY', 'LIFESTYLE', 'CULTURE', 'SHOPPING']

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display text-obsidian">Articles</h1>
          <p className="text-sm text-warm-gray mt-0.5">{articles.length} article{articles.length !== 1 ? 's' : ''}</p>
        </div>
        <Link href="/cms/articles/new" className="btn-primary text-xs">
          + New Article
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-border-warm">
        <div className="flex items-center gap-2">
          <span className="text-xs text-warm-gray">Status:</span>
          {statusOptions.map((s) => (
            <Link
              key={s}
              href={s === 'All' ? '/cms/articles' : `/cms/articles?status=${s}`}
              className={`text-xs px-3 py-1.5 border transition-colors ${
                (s === 'All' && !searchParams.status) || searchParams.status === s
                  ? 'border-obsidian bg-obsidian text-cream'
                  : 'border-border-warm text-warm-gray hover:border-obsidian'
              }`}
            >
              {s.charAt(0) + s.slice(1).toLowerCase()}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-warm-gray">Category:</span>
          {categoryOptions.map((c) => (
            <Link
              key={c}
              href={c === 'All' ? '/cms/articles' : `/cms/articles?category=${c}`}
              className={`text-xs px-3 py-1.5 border transition-colors ${
                (c === 'All' && !searchParams.category) || searchParams.category === c
                  ? 'border-obsidian bg-obsidian text-cream'
                  : 'border-border-warm text-warm-gray hover:border-obsidian'
              }`}
            >
              {c === 'All' ? 'All' : categoryLabel(c)}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-white border border-border-warm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-warm bg-cream">
              <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3">Title</th>
              <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3 hidden md:table-cell">Category</th>
              <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3">Status</th>
              <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3 hidden lg:table-cell">Author</th>
              <th className="text-left text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray px-5 py-3 hidden lg:table-cell">Published</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {articles.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-sm text-warm-gray">
                  No articles found.{' '}
                  <Link href="/cms/articles/new" className="text-obsidian underline">Create one</Link>
                </td>
              </tr>
            ) : (
              articles.map((article) => (
                <tr key={article.id} className="border-b border-border-warm last:border-0 hover:bg-cream transition-colors">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-obsidian line-clamp-1 max-w-xs">{article.title}</p>
                    <p className="text-xs text-warm-gray mt-0.5 line-clamp-1">{article.excerpt}</p>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <span className="text-xs text-warm-gray">{categoryLabel(article.category)}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Badge variant={
                        article.status === 'PUBLISHED' ? 'success' :
                        article.status === 'DRAFT' ? 'draft' : 'default'
                      }>
                        {article.status.toLowerCase()}
                      </Badge>
                      {article.isMembersOnly && (
                        <Badge variant="gold">Members</Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <span className="text-xs text-warm-gray">{article.author.name}</span>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <span className="text-xs text-warm-gray">
                      {article.publishedAt ? formatDate(article.publishedAt) : '—'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Link href={`/cms/articles/${article.id}`}
                        className="text-xs text-warm-gray hover:text-obsidian transition-colors">
                        Edit
                      </Link>
                      {article.status === 'PUBLISHED' && (
                        <Link href={`/editorial/${article.slug}`} target="_blank"
                          className="text-xs text-warm-gray hover:text-obsidian transition-colors">
                          View ↗
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
