import { NextRequest, NextResponse } from 'next/server'

/**
 * Protege el panel de administración de Keystatic con contraseña.
 * El usuario puede ser cualquiera — solo importa la contraseña.
 * La contraseña se configura en KEYSTATIC_SECRET (variable de entorno).
 */
export function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith('/keystatic')) {
    return NextResponse.next()
  }

  const secret = process.env.KEYSTATIC_SECRET
  if (!secret) {
    // Si no hay contraseña configurada, bloquea el acceso completamente
    return new NextResponse('Admin no configurado', { status: 503 })
  }

  const authorization = req.headers.get('Authorization')
  if (authorization?.startsWith('Basic ')) {
    const encoded = authorization.slice(6)
    const decoded = Buffer.from(encoded, 'base64').toString('utf-8')
    const password = decoded.split(':').slice(1).join(':') // Todo después del primer ':'
    if (password === secret) {
      return NextResponse.next()
    }
  }

  return new NextResponse('Acceso restringido — Pisos ATM Admin', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Pisos ATM Admin"',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}

export const config = {
  matcher: ['/keystatic/:path*'],
}
