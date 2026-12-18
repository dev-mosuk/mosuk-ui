import { LEGACY_PATH_REDIRECT_BY_SOURCE } from '@/shared/routing/legacy-path-redirects';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const destination = LEGACY_PATH_REDIRECT_BY_SOURCE.get(pathname);

  if (!destination || destination === pathname) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = destination;

  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    '/components/:path*',
    '/blocks/:path*',
    '/hooks/:path*',
    '/providers/:path*',
    '/services/:path*',
    '/layout/:path*',
  ],
};
