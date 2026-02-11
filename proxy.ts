import { NextRequest, NextResponse } from 'next/server';

/**
 * Middleware for:
 * - A/B Testing
 * - Geo-targeting
 * - Feature flags
 * - Analytics tracking headers
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();

  // Add unique request ID for tracking
  const requestId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  response.headers.set('x-request-id', requestId);

  // A/B Testing: Assign user to test variant (70% control, 30% variant)
  const testVariant = Math.random() > 0.7 ? 'variant' : 'control';
  response.headers.set('x-ab-test-variant', testVariant);

  // Geo-targeting: Detect user location from headers (Vercel provides these)
  const country = request.headers.get('x-vercel-ip-country') || 'US';
  const region = request.headers.get('x-vercel-ip-country-region') || 'CA';
  const city = request.headers.get('x-vercel-ip-city') || 'San Francisco';

  // Set geo-targeting cookie
  response.cookies.set('x-user-country', country, {
    maxAge: 60 * 60 * 24 * 30, // 30 days
    httpOnly: true,
  });

  response.cookies.set('x-user-region', region, {
    maxAge: 60 * 60 * 24 * 30,
    httpOnly: true,
  });

  response.cookies.set('x-user-city', city, {
    maxAge: 60 * 60 * 24 * 30,
    httpOnly: true,
  });

  // Add analytics headers for tracking
  response.headers.set('x-analytics-country', country);
  response.headers.set('x-analytics-region', region);
  response.headers.set('x-analytics-city', city);
  response.headers.set('x-ab-test', testVariant);

  return response;
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
