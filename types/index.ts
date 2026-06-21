import type { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: DefaultSession['user'] & {
      id: string
      role: string
    }
  }
}

export interface ArticleWithAuthor {
  id: string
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
  publishedAt: Date | null
  createdAt: Date
  updatedAt: Date
  authorId: string
  author: {
    id: string
    name: string | null
    avatarUrl: string | null
  }
}

export interface ProductCard {
  id: string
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

export interface CollectionWithProducts {
  id: string
  title: string
  slug: string
  description: string
  coverImage: string
  category: string
  isPublished: boolean
  createdAt: Date
  curatorId: string
  curator: {
    name: string | null
  }
  products: Array<{
    order: number
    product: ProductCard
  }>
}

export type UserRole = 'MEMBER' | 'EDITOR' | 'ADMIN'
export type ArticleCategory = 'STYLE' | 'BEAUTY' | 'LIFESTYLE' | 'CULTURE' | 'SHOPPING'
export type ProductCategory = 'CLOTHING' | 'SHOES' | 'BAGS' | 'JEWELLERY' | 'BEAUTY' | 'FRAGRANCE' | 'HOMEWARES' | 'ACCESSORIES'
export type ArticleStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
