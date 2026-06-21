import { notFound, redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { getSession } from '@/lib/auth'
import { ArticleEditor } from '@/components/cms/ArticleEditor'

export const metadata = { title: 'Edit Article — CMS' }

export default async function EditArticlePage({ params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session) redirect('/login')

  const article = await prisma.article.findUnique({
    where: { id: params.id },
    include: { author: { select: { name: true } } },
  })

  if (!article) notFound()

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-display text-obsidian">Edit Article</h1>
        <p className="text-sm text-warm-gray mt-1">Last updated: {new Date(article.updatedAt).toLocaleDateString('en-GB')}</p>
      </div>
      <ArticleEditor article={article} authorId={session.user.id} />
    </div>
  )
}
