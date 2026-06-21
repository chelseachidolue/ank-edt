import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'gold' | 'outline' | 'success' | 'draft'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-cream-200 text-warm-gray',
    gold: 'bg-gold-pale text-gold-dark',
    outline: 'border border-border-warm text-warm-gray',
    success: 'bg-green-50 text-green-700',
    draft: 'bg-amber-50 text-amber-700',
  }

  return (
    <span className={cn(
      'inline-block text-[0.65rem] font-medium tracking-[0.1em] uppercase px-2 py-0.5',
      variants[variant],
      className
    )}>
      {children}
    </span>
  )
}
