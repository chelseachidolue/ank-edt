'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { slugify, formatPrice } from '@/lib/utils'

interface CollectionFormData {
  title: string
  slug: string
  description: string
  coverImage: string
  category: string
  isPublished: boolean
}

interface Product {
  id: string
  name: string
  brand: string
  price: number
  currency: string
  image: string
  category: string
}

const CATEGORIES = ['STYLE', 'BEAUTY', 'LIFESTYLE', 'CULTURE', 'SHOPPING']

export default function NewCollectionPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])
  const [productSearch, setProductSearch] = useState('')

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<CollectionFormData>({
    defaultValues: { category: 'STYLE', isPublished: false },
  })

  useEffect(() => {
    fetch('/api/products').then((r) => r.json()).then((data) => setAllProducts(data.products ?? []))
  }, [])

  const filteredProducts = allProducts.filter((p) =>
    productSearch === '' ||
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.brand.toLowerCase().includes(productSearch.toLowerCase())
  )

  function toggleProduct(id: string) {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  async function onSubmit(data: CollectionFormData) {
    if (!session) return
    setSaving(true)
    setError('')
    try {
      const res = await fetch('/api/collections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          curatorId: session.user.id,
          productIds: selectedProducts,
        }),
      })
      if (!res.ok) throw new Error('Failed to create collection')
      router.push('/cms/collections')
    } catch {
      setError('Failed to create collection. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-display text-obsidian">New Collection</h1>
        <p className="text-sm text-warm-gray mt-1">Create a curated shopping collection</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {error && <div className="px-4 py-3 text-sm bg-red-50 border border-red-200 text-red-700">{error}</div>}

          <Input
            label="Collection Title"
            id="title"
            placeholder="The Winter Edit"
            {...register('title', { required: true })}
            onChange={(e) => {
              setValue('title', e.target.value)
              setValue('slug', slugify(e.target.value))
            }}
            error={errors.title && 'Required'}
          />
          <Input label="URL Slug" id="slug" placeholder="the-winter-edit" {...register('slug', { required: true })} />

          <div>
            <label className="block text-xs font-medium tracking-wide uppercase text-warm-gray mb-2">Description</label>
            <textarea
              rows={4}
              className="w-full px-4 py-3 border border-border-warm bg-white text-sm focus:outline-none focus:border-obsidian resize-none"
              placeholder="Describe this collection…"
              {...register('description', { required: true })}
            />
          </div>

          <Input label="Cover Image URL" id="coverImage" type="url" {...register('coverImage', { required: true })} />

          {/* Product selector */}
          <div>
            <label className="block text-xs font-medium tracking-wide uppercase text-warm-gray mb-3">
              Add Products ({selectedProducts.length} selected)
            </label>
            <input
              type="text"
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              placeholder="Search products…"
              className="w-full px-4 py-2.5 border border-border-warm bg-white text-sm focus:outline-none focus:border-obsidian mb-3"
            />
            <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto border border-border-warm p-3">
              {filteredProducts.map((product) => {
                const selected = selectedProducts.includes(product.id)
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => toggleProduct(product.id)}
                    className={`flex items-center gap-2 p-2 text-left border transition-colors ${
                      selected ? 'border-obsidian bg-obsidian/5' : 'border-border-warm hover:border-obsidian/50'
                    }`}
                  >
                    <div className="relative w-10 h-10 flex-shrink-0 overflow-hidden">
                      <Image src={product.image} alt={product.name} fill className="object-cover" sizes="40px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.65rem] font-medium text-warm-gray truncate">{product.brand}</p>
                      <p className="text-xs text-obsidian truncate">{product.name}</p>
                      <p className="text-[0.65rem] text-warm-gray">{formatPrice(product.price, product.currency)}</p>
                    </div>
                    {selected && (
                      <svg className="w-4 h-4 text-obsidian flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="bg-white border border-border-warm p-5 space-y-4">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-warm-gray">Settings</p>
            <div>
              <label className="block text-xs text-warm-gray mb-1.5">Category</label>
              <select className="w-full px-3 py-2 border border-border-warm bg-white text-sm focus:outline-none" {...register('category')}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c.charAt(0) + c.slice(1).toLowerCase()}</option>
                ))}
              </select>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-obsidian" {...register('isPublished')} />
              <span className="text-sm text-obsidian">Publish immediately</span>
            </label>
          </div>

          {watch('coverImage') && (
            <div className="relative aspect-[3/2] overflow-hidden bg-cream-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={watch('coverImage')} alt="Cover preview" className="w-full h-full object-cover" />
            </div>
          )}

          <div className="flex gap-3">
            <Button type="submit" variant="primary" loading={saving} className="flex-1">
              Create Collection
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
