'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

interface ProductFormData {
  name: string
  brand: string
  price: number
  originalPrice: number | null
  currency: string
  image: string
  imageAlt: string
  affiliateUrl: string
  retailer: string
  category: string
  tags: string
  inStock: boolean
  isNew: boolean
  isSale: boolean
}

const CATEGORIES = ['CLOTHING', 'SHOES', 'BAGS', 'JEWELLERY', 'BEAUTY', 'FRAGRANCE', 'HOMEWARES', 'ACCESSORIES']

export default function NewProductPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, watch, formState: { errors } } = useForm<ProductFormData>({
    defaultValues: {
      currency: 'GBP',
      category: 'CLOTHING',
      inStock: true,
      isNew: false,
      isSale: false,
    },
  })

  async function onSubmit(data: ProductFormData) {
    setSaving(true)
    setError('')
    try {
      const body = {
        ...data,
        price: Number(data.price),
        originalPrice: data.originalPrice ? Number(data.originalPrice) : null,
        tags: JSON.stringify(data.tags.split(',').map((t) => t.trim()).filter(Boolean)),
      }
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error('Failed to create product')
      router.push('/cms/products')
    } catch {
      setError('Failed to create product. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-display text-obsidian">Add Product</h1>
        <p className="text-sm text-warm-gray mt-1">Add an affiliate product to the catalogue</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-5">
        {error && (
          <div className="px-4 py-3 text-sm bg-red-50 border border-red-200 text-red-700">{error}</div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Input label="Product Name" id="name" {...register('name', { required: true })} error={errors.name && 'Required'} />
          <Input label="Brand" id="brand" {...register('brand', { required: true })} error={errors.brand && 'Required'} />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Input label="Price" id="price" type="number" step="0.01" {...register('price', { required: true })} error={errors.price && 'Required'} />
          <Input label="Original Price" id="originalPrice" type="number" step="0.01" placeholder="Optional" {...register('originalPrice')} />
          <div>
            <label className="block text-xs font-medium tracking-wide uppercase text-warm-gray mb-2">Currency</label>
            <select className="w-full px-4 py-3 border border-border-warm bg-white text-sm focus:outline-none" {...register('currency')}>
              <option value="GBP">GBP £</option>
              <option value="USD">USD $</option>
              <option value="EUR">EUR €</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium tracking-wide uppercase text-warm-gray mb-2">Category</label>
            <select className="w-full px-4 py-3 border border-border-warm bg-white text-sm focus:outline-none" {...register('category')}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c.charAt(0) + c.slice(1).toLowerCase()}</option>
              ))}
            </select>
          </div>
          <Input label="Retailer" id="retailer" placeholder="Net-A-Porter" {...register('retailer')} />
        </div>

        <Input label="Affiliate URL" id="affiliateUrl" type="url" placeholder="https://..." {...register('affiliateUrl', { required: true })} error={errors.affiliateUrl && 'Required'} />
        <Input label="Product Image URL" id="image" type="url" placeholder="https://images.unsplash.com/..." {...register('image', { required: true })} error={errors.image && 'Required'} />
        <Input label="Image Alt Text" id="imageAlt" placeholder="Describe the image" {...register('imageAlt')} />
        <Input label="Tags (comma-separated)" id="tags" placeholder="blazer, workwear, investment" {...register('tags')} />

        {watch('image') && (
          <div className="relative w-40 aspect-[3/4] overflow-hidden bg-cream-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={watch('image')} alt="Preview" className="w-full h-full object-cover" />
          </div>
        )}

        <div className="flex items-center gap-6">
          {[
            { name: 'inStock' as const, label: 'In Stock' },
            { name: 'isNew' as const, label: 'Mark as New' },
            { name: 'isSale' as const, label: 'On Sale' },
          ].map(({ name, label }) => (
            <label key={name} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-obsidian" {...register(name)} />
              <span className="text-sm text-obsidian">{label}</span>
            </label>
          ))}
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="submit" variant="primary" loading={saving}>
            Add Product
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
