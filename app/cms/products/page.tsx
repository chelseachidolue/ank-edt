import Link from 'next/link'
import Image from 'next/image'
import { prisma } from '@/lib/db'
import { formatPrice, categoryLabel } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

export const metadata = { title: 'Products — CMS' }

export default async function CMSProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display text-obsidian">Products</h1>
          <p className="text-sm text-warm-gray mt-0.5">{products.length} products in the affiliate catalogue</p>
        </div>
        <Link href="/cms/products/new" className="btn-primary text-xs">
          + Add Product
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white border border-border-warm overflow-hidden">
            <div className="relative aspect-square">
              <Image src={product.image} alt={product.name} fill className="object-cover" sizes="300px" />
              <div className="absolute top-2 left-2 flex flex-col gap-1">
                {product.isNew && <Badge variant="default">New</Badge>}
                {product.isSale && <Badge variant="gold">Sale</Badge>}
                {!product.inStock && <Badge>Out of Stock</Badge>}
              </div>
            </div>
            <div className="p-4">
              <p className="text-[0.65rem] font-medium tracking-[0.1em] uppercase text-warm-gray mb-1">
                {product.brand}
              </p>
              <p className="text-sm font-medium text-obsidian leading-snug mb-1.5">{product.name}</p>
              <p className="text-xs text-warm-gray mb-1">{categoryLabel(product.category)}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm font-medium">{formatPrice(product.price, product.currency)}</span>
                <div className="flex items-center gap-2">
                  <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-warm-gray hover:text-obsidian transition-colors">
                    ↗
                  </a>
                  <button className="text-xs text-warm-gray hover:text-obsidian transition-colors">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
