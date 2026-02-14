import { NextRequest, NextResponse } from 'next/server'
import { decrypt } from '@/lib/auth'

export default async function proxy(request: NextRequest) {
  const session = request.cookies.get('session')?.value

  if (request.nextUrl.pathname === '/') {
    return NextResponse.next()
  }

  if (request.nextUrl.pathname.startsWith('/login')) {
    if (session) {
      try {
        await decrypt(session)
        return NextResponse.redirect(new URL('/dashboard', request.url))
      } catch (e) {
        // Session invalid, continue to login
      }
    }
    return NextResponse.next()
  }

  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    await decrypt(session)
    return NextResponse.next()
  } catch (e) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
