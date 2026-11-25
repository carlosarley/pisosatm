import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Keystatic (editor de contenido) queda oculto en produccion salvo KEYSTATIC_ENABLED=true
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isKeystatic =
    pathname === '/keystatic' || pathname.startsWith('/keystatic/') || pathname.startsWith('/api/keystatic')
  if (isKeystatic && process.env.NODE_ENV === 'production' && process.env.KEYSTATIC_ENABLED !== 'true') {
    return new NextResponse('Not found', { status: 404 })
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
