import { redirect } from 'next/navigation'
import Link from 'next/link'
import { getSession } from '@/lib/auth'

export const metadata = { title: 'CMS — ANK Editorial' }

export default async function CMSLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()

  if (!session || !['EDITOR', 'ADMIN'].includes(session.user?.role ?? '')) {
    redirect('/login?from=cms')
  }

  const isAdmin = session.user.role === 'ADMIN'

  return (
    <div className="min-h-screen bg-cream-200 flex">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-obsidian text-cream flex flex-col">
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="font-display text-xl tracking-[0.18em] uppercase text-cream hover:text-gold transition-colors block mb-1">
            ANK
          </Link>
          <span className="text-[0.6rem] font-medium tracking-[0.14em] uppercase text-gold">Editorial CMS</span>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <p className="text-[0.6rem] font-medium tracking-[0.14em] uppercase text-white/30 px-3 py-2">Content</p>

          {[
            { href: '/cms', label: 'Dashboard', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z' },
            { href: '/cms/articles', label: 'Articles', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
            { href: '/cms/products', label: 'Products', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
            { href: '/cms/collections', label: 'Collections', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/70 hover:text-cream hover:bg-white/10 transition-colors"
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
              </svg>
              {item.label}
            </Link>
          ))}

          {isAdmin && (
            <>
              <p className="text-[0.6rem] font-medium tracking-[0.14em] uppercase text-white/30 px-3 py-2 mt-4">Admin</p>
              <Link href="/cms/team" className="flex items-center gap-3 px-3 py-2.5 text-sm text-white/70 hover:text-cream hover:bg-white/10 transition-colors">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Team
              </Link>
            </>
          )}
        </nav>

        {/* User info */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-7 h-7 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-medium">
              {session.user.name?.[0]?.toUpperCase() ?? 'E'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-cream truncate">{session.user.name}</p>
              <p className="text-[0.6rem] text-white/40 capitalize">{session.user.role?.toLowerCase()}</p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-3 py-2 text-xs text-white/50 hover:text-cream transition-colors mt-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            View site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
