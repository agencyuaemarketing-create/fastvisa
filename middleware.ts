import { NextResponse, type NextRequest } from 'next/server'

const canonicalHost = 'fastvisadocuments.com'
const legacyHost = `www.${canonicalHost}`

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host')?.toLowerCase().split(':')[0]
  const forwardedProto = request.headers.get('x-forwarded-proto')
  const isHttp = forwardedProto
    ? forwardedProto.split(',')[0].trim() === 'http'
    : request.nextUrl.protocol === 'http:'

  if (hostname === legacyHost || (hostname === canonicalHost && isHttp)) {
    const destination = new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${canonicalHost}`)
    return NextResponse.redirect(destination, 308)
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-canonical-path', request.nextUrl.pathname)
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)'],
}
