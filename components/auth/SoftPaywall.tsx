'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'

interface SoftPaywallProps {
  articleSlug?: string
}

export function SoftPaywall({ articleSlug }: SoftPaywallProps) {
  const { data: session } = useSession()

  if (session) return null

  const joinHref = `/join${articleSlug ? `?from=${encodeURIComponent(`/editorial/${articleSlug}`)}` : ''}`

  return (
    <div className="relative">
      {/* Fade mask over trailing content */}
      <div className="absolute -top-32 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-cream pointer-events-none z-10" />

      <div className="relative z-20 mx-auto max-w-2xl">
        {/* Divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-border-warm" />
          <span className="text-gold text-lg">◆</span>
          <div className="flex-1 h-px bg-border-warm" />
        </div>

        <div className="border border-border-warm bg-white px-8 py-10 text-center">
          <p className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-gold mb-4">
            Members Exclusive
          </p>
          <h3 className="font-display text-display-md text-obsidian mb-4 font-editorial">
            Join ANK. It's free.
          </h3>
          <p className="text-sm text-warm-gray leading-relaxed mb-8 max-w-md mx-auto">
            Create a free account for unlimited access to every article, curated shopping collections,
            personalised recommendations, and our weekly newsletter.
          </p>

          {/* Benefits list */}
          <ul className="text-sm text-obsidian space-y-3 mb-8 text-left max-w-xs mx-auto">
            {[
              'Unlimited access to every article',
              'Curated shopping collections',
              'Save products to your wishlist',
              'Personalised recommendations',
              'The ANK weekly newsletter',
              'Reading list & saved pieces',
            ].map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {benefit}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={joinHref} className="btn-primary text-sm">
              Join Free — It Takes 30 Seconds
            </Link>
            <Link href="/login" className="btn-outline text-sm">
              Already a member? Sign in
            </Link>
          </div>

          <p className="text-xs text-warm-gray-light mt-6">
            No payment required. No subscription. Just access.
          </p>
        </div>
      </div>
    </div>
  )
}
