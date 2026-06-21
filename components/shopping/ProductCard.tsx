'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useState } from 'react'
import { formatPrice } from '@/lib/utils'
import type { ProductCard as ProductCardType } from '@/types'

interface ProductCardProps {
  product: ProductCardType
  source?: string
  showWishlist?: boolean
}

export function ProductCard({ product, source, showWishlist = true }: ProductCardProps) {
  const { data: session } = useSession()
  const [wishlisted, setWishlisted] = useState(false)
  const [loading, setLoading] = useState(false)

  const affiliateHref = `/api/affiliate/track?productId=${product.id}&redirect=${encodeURIComponent(product.affiliateUrl)}${source ? `&source=${encodeURIComponent(source)}` : ''}`

  async function toggleWishlist(e: React.MouseEvent) {
    e.preventDefault()
    if (!session) {
      window.location.href = '/join?from=wishlist'
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/wishlist', {
        method: wishlisted ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id }),
      })
      if (res.ok) setWishlisted(!wishlisted)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="group product-card-hover">
      <div className="relative aspect-[3/4] overflow-hidden bg-cream-200 mb-4">
        <Link href={affiliateHref} target="_blank" rel="noopener noreferrer sponsored">
          <Image
            src={product.image}
            alt={product.imageAlt || product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="text-[0.6rem] tracking-[0.12em] uppercase bg-obsidian text-cream px-2 py-0.5">
              New
            </span>
          )}
          {product.isSale && (
            <span className="text-[0.6rem] tracking-[0.12em] uppercase bg-gold text-white px-2 py-0.5">
              Sale
            </span>
          )}
          {!product.inStock && (
            <span className="text-[0.6rem] tracking-[0.12em] uppercase bg-warm-gray/80 text-white px-2 py-0.5">
              Sold Out
            </span>
          )}
        </div>

        {/* Wishlist button */}
        {showWishlist && (
          <button
            onClick={toggleWishlist}
            disabled={loading}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-white transition-colors"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <svg
              className={`w-4 h-4 transition-colors ${wishlisted ? 'text-gold fill-gold' : 'text-warm-gray'}`}
              fill={wishlisted ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        )}

        {/* Quick shop overlay */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-obsidian">
          <Link
            href={affiliateHref}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex items-center justify-center py-3 text-cream text-xs font-medium tracking-[0.12em] uppercase hover:bg-obsidian/85 transition-colors"
          >
            Shop at {product.retailer || product.brand}
            <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
        </div>
      </div>

      <div>
        <p className="text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray mb-1">
          {product.brand}
        </p>
        <Link href={affiliateHref} target="_blank" rel="noopener noreferrer sponsored">
          <h3 className="text-sm font-medium text-obsidian hover:text-gold transition-colors leading-snug mb-2">
            {product.name}
          </h3>
        </Link>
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
    </div>
  )
}
