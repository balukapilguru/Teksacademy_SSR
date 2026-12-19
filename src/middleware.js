import { NextResponse } from 'next/server';
import { GONE_URLS } from './lib/goneUrls.js';

// Legacy URLs from the old WordPress / Amazon-style links that no longer exist
const LEGACY_GONE_PATTERNS = [
  /^\/(wp-content|wp-admin|wp-includes|cgi-bin)(\/|$)/,
  /^\/(index\.php|index\.html)$/,
  /(^|\/)feed\/?$/,
  /^\/(tag|comments|course-category)\//,
  /^\/gp\//,
  /\/ref=/,
  /^\/&/,
];

function goneResponse(request) {
  const rewriteUrl = new URL('/410', request.url);
  const response = NextResponse.rewrite(rewriteUrl, {
    status: 410,
    statusText: 'Gone',
  });
  // Prevent caching of the 410 response
  response.headers.set('Cache-Control', 'no-store, max-age=0');
  return response;
}

export function middleware(request) {
  const pathname = request.nextUrl.pathname;

  // Intercept any request starting with /virtuals/ or exactly /virtuals
  if (pathname.startsWith('/virtuals/') || pathname === '/virtuals') {
    return goneResponse(request);
  }

  // Exact retired URLs (trailing slash ignored)
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (GONE_URLS.has(pathname) || GONE_URLS.has(normalizedPath)) {
    return goneResponse(request);
  }

  if (LEGACY_GONE_PATTERNS.some((re) => re.test(pathname))) {
    return goneResponse(request);
  }

  return NextResponse.next();
}

export const config = {
  // Run on every path so the exact list above can match any asset or page
  matcher: ['/((?!_next/image).*)'],
};
