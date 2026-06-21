'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Style', href: '/style' },
  { label: 'Beauty', href: '/beauty' },
  { label: 'Lifestyle', href: '/lifestyle' },
  { label: 'Culture', href: '/culture' },
  { label: 'Shopping', href: '/shopping' },
]

export function Navbar() {
  const { data: session } = useSession()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const isEditor = session?.user?.role === 'EDITOR' || session?.user?.role === 'ADMIN'

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-border-warm">
      {/* Ticker bar */}
      <div className="bg-obsidian text-cream py-2 overflow-hidden">
        <div className="marquee">
          <div className="marquee-content">
            {[...Array(3)].map((_, i) => (
              <span key={i} className="inline-flex items-center">
                <span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium px-8">
                  The Winter Edit Is Live
                </span>
                <span className="text-gold mx-4">◆</span>
                <span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium px-8">
                  New: Fragrance Wardrobe Guide
                </span>
                <span className="text-gold mx-4">◆</span>
                <span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium px-8">
                  Join Free — Unlock Every Article
                </span>
                <span className="text-gold mx-4">◆</span>
                <span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium px-8">
                  Party Season Edit Now Available
                </span>
                <span className="text-gold mx-4">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container-site">
        {/* Main header row */}
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-1 text-warm-gray hover:text-obsidian"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="font-display text-3xl font-light tracking-[0.15em] uppercase text-obsidian hover:text-warm-gray transition-colors"
          >
            ANK
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.7rem] font-medium tracking-[0.14em] uppercase text-warm-gray hover:text-obsidian transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {session ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 text-sm text-warm-gray hover:text-obsidian transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-gold-pale flex items-center justify-center text-gold-dark text-xs font-medium">
                    {session.user?.name?.[0]?.toUpperCase() ?? 'M'}
                  </div>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-border-warm shadow-lg z-50">
                      <div className="px-4 py-3 border-b border-border-warm">
                        <p className="text-xs text-warm-gray">Signed in as</p>
                        <p className="text-sm font-medium text-obsidian truncate">{session.user?.name}</p>
                      </div>
                      <div className="py-1">
                        <Link href="/dashboard" onClick={() => setProfileOpen(false)}
                          className="block px-4 py-2.5 text-sm text-obsidian hover:bg-cream transition-colors">
                          Dashboard
                        </Link>
                        <Link href="/wishlist" onClick={() => setProfileOpen(false)}
                          className="block px-4 py-2.5 text-sm text-obsidian hover:bg-cream transition-colors">
                          Wishlist
                        </Link>
                        <Link href="/reading-list" onClick={() => setProfileOpen(false)}
                          className="block px-4 py-2.5 text-sm text-obsidian hover:bg-cream transition-colors">
                          Reading List
                        </Link>
                        <Link href="/recommendations" onClick={() => setProfileOpen(false)}
                          className="block px-4 py-2.5 text-sm text-obsidian hover:bg-cream transition-colors">
                          For You
                        </Link>
                        {isEditor && (
                          <>
                            <div className="h-px bg-border-warm my-1" />
                            <Link href="/cms" onClick={() => setProfileOpen(false)}
                              className="block px-4 py-2.5 text-sm text-gold hover:bg-cream transition-colors">
                              CMS Dashboard
                            </Link>
                          </>
                        )}
                        <div className="h-px bg-border-warm my-1" />
                        <button
                          onClick={() => { setProfileOpen(false); signOut() }}
                          className="w-full text-left px-4 py-2.5 text-sm text-warm-gray hover:bg-cream transition-colors"
                        >
                          Sign out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="text-[0.7rem] font-medium tracking-[0.1em] uppercase text-warm-gray hover:text-obsidian transition-colors hidden sm:block">
                  Sign in
                </Link>
                <Link href="/join" className="btn-primary text-xs py-2 px-4">
                  Join Free
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Category nav line */}
        <div className="hidden lg:block h-px bg-border-warm" />
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border-warm bg-cream">
          <nav className="container-site py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-medium tracking-wide text-obsidian border-b border-border-warm/50 last:border-0"
              >
                {link.label}
              </Link>
            ))}
            {!session && (
              <div className="pt-3 flex gap-3">
                <Link href="/join" onClick={() => setMobileOpen(false)} className="btn-primary text-xs">
                  Join Free
                </Link>
                <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-outline text-xs">
                  Sign in
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
