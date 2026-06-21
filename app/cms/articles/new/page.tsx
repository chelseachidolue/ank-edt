import { ArticleEditor } from '@/components/cms/ArticleEditor'
import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'

export const metadata = { title: 'New Article — CMS' }

export default async function NewArticlePage() {
  const session = await getSession()
  if (!session) redirect('/login')

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-display text-obsidian">New Article</h1>
        <p className="text-sm text-warm-gray mt-1">Create and publish editorial content</p>
      </div>
      <ArticleEditor authorId={session.user.id} />
    </div>
  )
}
