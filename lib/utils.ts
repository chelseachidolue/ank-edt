import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number, currency = 'GBP'): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length).trimEnd() + '…'
}

export function parseTags(tags: string): string[] {
  try { return JSON.parse(tags) } catch { return [] }
}

export function categoryLabel(category: string): string {
  const labels: Record<string, string> = {
    STYLE: 'Style',
    BEAUTY: 'Beauty',
    LIFESTYLE: 'Lifestyle',
    CULTURE: 'Culture',
    SHOPPING: 'Shopping',
    CLOTHING: 'Clothing',
    SHOES: 'Shoes',
    BAGS: 'Bags',
    JEWELLERY: 'Jewellery',
    FRAGRANCE: 'Fragrance',
    HOMEWARES: 'Homewares',
    ACCESSORIES: 'Accessories',
  }
  return labels[category] ?? category
}

export function estimateReadTime(content: string): number {
  const words = content.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}
