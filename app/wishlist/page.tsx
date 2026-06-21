'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { formatPrice } from '@/lib/utils'

interface WishlistProduct {
  id: string
  name: string
  brand: string
  price: number
  originalPrice: number | null
  currency: string
  image: string
  affiliateUrl: string
  retailer: string
  isSale: boolean
  isNew: boolean
  inStock: boolean
}

interface WishlistItem {
  id: string
  createdAt: string
  product: WishlistProduct
}

export default function WishlistPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [items, setItems] = useState<WishlistItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/join?from=/wishlist')
      return
    }
    if (status === 'authenticated') {
      fetch('/api/wishlist')
        .then((r) => r.json())
        .then((data) => { setItems(data.items ?? []); setLoading(false) })
    }
  }, [status, router])

  async function removeItem(productId: string) {
    await fetch('/api/wishlist', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId }),
    })
    setItems((prev) => prev.filter((i) => i.product.id !== productId))
  }

  if (loading || status === 'loading') {
    return (
      <div className="container-site py-16 text-center">
        <p className="text-warm-gray">Loading your wishlist…</p>
      </div>
    )
  }

  return (
    <div className="container-site py-12">
      <div className="mb-10 pb-8 border-b border-border-warm">
        <p className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-gold mb-2">Member</p>
        <h1 className="font-display text-display-xl text-obsidian">My Wishlist</h1>
        <p className="text-warm-gray text-sm mt-2">{items.length} {items.length === 1 ? 'piece' : 'pieces'} saved</p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center border border-border-warm">
            <svg className="w-6 h-6 text-warm-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="font-display text-display-sm text-obsidian mb-3">Your wishlist is empty</h2>
          <p className="text-sm text-warm-gray mb-8 max-w-xs mx-auto">
            Save pieces from our shopping edit and they'll appear here for easy access.
          </p>
          <Link href="/shopping" className="btn-primary text-sm">
            Explore the Edit
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
            {items.map(({ product }) => (
              <div key={product.id} className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-cream-200 mb-4">
                  <Link
                    href={`/api/affiliate/track?productId=${product.id}&redirect=${encodeURIComponent(product.affiliateUrl)}&source=wishlist`}
                    target="_blank" rel="noopener noreferrer sponsored"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </Link>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white flex items-center justify-center transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <svg className="w-4 h-4 text-obsidian" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  {product.isNew && (
                    <span className="absolute top-3 left-3 text-[0.6rem] tracking-[0.12em] uppercase bg-obsidian text-cream px-2 py-0.5">New</span>
                  )}
                  {product.isSale && (
                    <span className="absolute top-3 left-3 text-[0.6rem] tracking-[0.12em] uppercase bg-gold text-white px-2 py-0.5">Sale</span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-obsidian">
                    <Link
                      href={`/api/affiliate/track?productId=${product.id}&redirect=${encodeURIComponent(product.affiliateUrl)}&source=wishlist`}
                      target="_blank" rel="noopener noreferrer sponsored"
                      className="flex items-center justify-center py-3 text-cream text-xs font-medium tracking-[0.12em] uppercase"
                    >
                      Shop at {product.retailer || product.brand}
                    </Link>
                  </div>
                </div>
                <p className="text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray mb-1">{product.brand}</p>
                <p className="text-sm font-medium text-obsidian leading-snug mb-1.5">{product.name}</p>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${product.isSale ? 'text-red-600' : 'text-obsidian'}`}>
                    {formatPrice(product.price, product.currency)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-warm-gray line-through">
                      {formatPrice(product.originalPrice, product.currency)}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-border-warm text-xs text-warm-gray-light text-center">
            ANK Editorial may earn commission on purchases made through affiliate links.
          </div>
        </>
      )}
    </div>
  )
}
