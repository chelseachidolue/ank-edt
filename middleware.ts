import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    // CMS routes require EDITOR or ADMIN role
    if (path.startsWith('/cms')) {
      if (!token || !['EDITOR', 'ADMIN'].includes(token.role as string)) {
        return NextResponse.redirect(new URL('/login?from=cms', req.url))
      }
    }

    // Member routes require any authenticated user
    if (path.startsWith('/dashboard') || path.startsWith('/wishlist') ||
        path.startsWith('/reading-list') || path.startsWith('/recommendations')) {
      if (!token) {
        return NextResponse.redirect(new URL(`/join?from=${encodeURIComponent(path)}`, req.url))
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: () => true, // let the middleware function handle it
    },
  }
)

export const config = {
  matcher: [
    '/cms/:path*',
    '/dashboard/:path*',
    '/wishlist/:path*',
    '/reading-list/:path*',
    '/recommendations/:path*',
  ],
}
