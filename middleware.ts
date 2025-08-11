import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

function hasAuthCookie(request: NextRequest): boolean {
  const cookie = request.cookies.get('lms_auth')
  return Boolean(cookie?.value)
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect dashboard pages
  if (pathname.startsWith('/dashboard')) {
    if (!hasAuthCookie(request)) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      url.searchParams.set('next', pathname)
      return NextResponse.redirect(url)
    }
    return NextResponse.next()
  }

  // Protect write API routes (non-auth)
  if (
    pathname.startsWith('/api/') &&
    !pathname.startsWith('/api/auth/')
  ) {
    const method = request.method.toUpperCase()
    if (method !== 'GET' && !hasAuthCookie(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/api/:path*',
  ],
}


