import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export function middleware(req: NextRequest) {
  // Default language Amharic; could extend to switch based on cookie
  const res = NextResponse.next()
  res.headers.set('x-app-name', 'ET-AGRO')
  return res
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
