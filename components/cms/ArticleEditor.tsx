'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { slugify } from '@/lib/utils'

interface ArticleFormData {
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  coverAlt: string
  category: string
  tags: string
  status: string
  isMembersOnly: boolean
  readTime: number
}

interface ArticleEditorProps {
  article?: ArticleFormData & { id: string }
  authorId: string
}

const CATEGORIES = ['STYLE', 'BEAUTY', 'LIFESTYLE', 'CULTURE', 'SHOPPING']

export function ArticleEditor({ article, authorId }: ArticleEditorProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ArticleFormData>({
    defaultValues: article ?? {
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      coverImage: '',
      coverAlt: '',
      category: 'STYLE',
      tags: '',
      status: 'DRAFT',
      isMembersOnly: false,
      readTime: 5,
    },
  })

  const title = watch('title')

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue('title', e.target.value)
    if (!article) {
      setValue('slug', slugify(e.target.value))
    }
  }

  async function save(data: ArticleFormData, publish = false) {
    const status = publish ? 'PUBLISHED' : data.status

    try {
      const body = {
        ...data,
        authorId,
        status,
        publishedAt: publish ? new Date().toISOString() : undefined,
        tags: JSON.stringify(
          data.tags.split(',').map((t) => t.trim()).filter(Boolean)
        ),
      }

      const url = article ? `/api/articles/${article.id}` : '/api/articles'
      const method = article ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const { error: msg } = await res.json().catch(() => ({}))
        setError(msg ?? 'Failed to save article')
        return
      }

      const saved = await res.json()
      setSuccess(publish ? 'Article published!' : 'Draft saved.')
      setTimeout(() => setSuccess(''), 3000)

      if (!article) {
        router.push(`/cms/articles/${saved.id}`)
      }
    } catch {
      setError('Failed to save article. Please try again.')
    }
  }

  async function onSaveDraft(data: ArticleFormData) {
    setSaving(true)
    setError('')
    await save(data, false)
    setSaving(false)
  }

  async function onPublish(data: ArticleFormData) {
    setPublishing(true)
    setError('')
    await save(data, true)
    setPublishing(false)
  }

  return (
    <form className="space-y-6">
      {(error || success) && (
        <div className={`px-4 py-3 text-sm border ${error ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'}`}>
          {error || success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main editor area */}
        <div className="lg:col-span-2 space-y-5">
          <div>
            <label className="block text-xs font-medium tracking-wide uppercase text-warm-gray mb-2">
              Article Title
            </label>
            <input
              className="w-full px-4 py-3 border border-border-warm bg-white text-obsidian text-lg font-display focus:outline-none focus:border-obsidian transition-colors"
              placeholder="Enter article title…"
              {...register('title', { required: 'Title is required' })}
              onChange={handleTitleChange}
            />
            {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>}
          </div>

          <Input
            label="URL Slug"
            id="slug"
            placeholder="url-slug"
            {...register('slug', { required: 'Slug is required' })}
            error={errors.slug?.message}
          />

          <div>
            <label className="block text-xs font-medium tracking-wide uppercase text-warm-gray mb-2">
              Excerpt
            </label>
            <textarea
              rows={3}
              className="w-full px-4 py-3 border border-border-warm bg-white text-obsidian text-sm focus:outline-none focus:border-obsidian transition-colors resize-none"
              placeholder="A compelling summary that appears in article cards and SEO…"
              {...register('excerpt', { required: 'Excerpt is required' })}
            />
            {errors.excerpt && <p className="mt-1 text-xs text-red-500">{errors.excerpt.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium tracking-wide uppercase text-warm-gray mb-2">
              Article Content
              <span className="ml-2 normal-case font-normal text-warm-gray-light">(Markdown supported)</span>
            </label>
            <textarea
              rows={24}
              className="w-full px-4 py-3 border border-border-warm bg-white text-obsidian text-sm font-mono focus:outline-none focus:border-obsidian transition-colors resize-y"
              placeholder="Write your article here. Use ## for headings, **bold**, *italic*..."
              {...register('content', { required: 'Content is required' })}
            />
            {errors.content && <p className="mt-1 text-xs text-red-500">{errors.content.message}</p>}
          </div>
        </div>

        {/* Sidebar settings */}
        <div className="space-y-5">
          {/* Publish controls */}
          <div className="bg-white border border-border-warm p-5">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-warm-gray mb-4">Publish</p>

            <div className="space-y-3 mb-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-warm-gray">Status</span>
                <select
                  className="text-sm border border-border-warm px-2 py-1 focus:outline-none focus:border-obsidian"
                  {...register('status')}
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                loading={saving}
                onClick={handleSubmit(onSaveDraft)}
                className="flex-1"
              >
                Save Draft
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                loading={publishing}
                onClick={handleSubmit(onPublish)}
                className="flex-1"
              >
                Publish
              </Button>
            </div>

            {article && (
              <div className="mt-3 pt-3 border-t border-border-warm">
                <a
                  href={`/editorial/${article.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-warm-gray hover:text-obsidian transition-colors"
                >
                  View article ↗
                </a>
              </div>
            )}
          </div>

          {/* Category & metadata */}
          <div className="bg-white border border-border-warm p-5 space-y-4">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-warm-gray">Article Settings</p>

            <div>
              <label className="block text-xs text-warm-gray mb-1.5">Category</label>
              <select
                className="w-full px-3 py-2 border border-border-warm bg-white text-sm focus:outline-none focus:border-obsidian"
                {...register('category')}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c.charAt(0) + c.slice(1).toLowerCase()}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-warm-gray mb-1.5">Tags (comma-separated)</label>
              <input
                className="w-full px-3 py-2 border border-border-warm bg-white text-sm focus:outline-none focus:border-obsidian"
                placeholder="quiet luxury, fashion, style"
                {...register('tags')}
              />
            </div>

            <div>
              <label className="block text-xs text-warm-gray mb-1.5">Read Time (minutes)</label>
              <input
                type="number"
                min={1}
                max={60}
                className="w-full px-3 py-2 border border-border-warm bg-white text-sm focus:outline-none focus:border-obsidian"
                {...register('readTime', { valueAsNumber: true })}
              />
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-obsidian" {...register('isMembersOnly')} />
              <span className="text-sm text-obsidian">Members only</span>
            </label>
          </div>

          {/* Cover image */}
          <div className="bg-white border border-border-warm p-5 space-y-3">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-warm-gray">Cover Image</p>
            <Input
              label="Image URL"
              id="coverImage"
              type="url"
              placeholder="https://images.unsplash.com/…"
              {...register('coverImage')}
            />
            <Input
              label="Alt Text"
              id="coverAlt"
              placeholder="Describe the image for accessibility"
              {...register('coverAlt')}
            />
            {watch('coverImage') && (
              <div className="relative aspect-video overflow-hidden bg-cream-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={watch('coverImage')}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </form>
  )
}
