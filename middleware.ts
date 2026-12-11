import { NextResponse, type NextRequest } from 'next/server';
import { isPaidPlanTier } from '@/lib/plans';
import { isLoopbackHost, LOCAL_DEMO_COOKIE } from '@/lib/local-demo';

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const localDevelopment = process.env.NODE_ENV === 'development' && isLoopbackHost(request.nextUrl.hostname);
  const localDemoEnabled = localDevelopment && process.env.AIRBOOK_LOCAL_DEMO === 'true';
  const localDemo = localDevelopment && request.cookies.get(LOCAL_DEMO_COOKIE)?.value === '1';
  const isBookingPage = /^\/book\/[^/]+$/.test(path);

  if (localDemo && (path === '/login' || isBookingPage) && request.nextUrl.searchParams.has('exitDemo')) {
    const response = NextResponse.redirect(new URL(path, request.url));
    response.cookies.delete(LOCAL_DEMO_COOKIE);
    return response;
  }

  if (localDemoEnabled && (path === '/dashboard' || isBookingPage) && request.nextUrl.searchParams.get('localDemo') === '1') {
    const response = NextResponse.redirect(new URL(path, request.url));
    response.cookies.set(LOCAL_DEMO_COOKIE, '1', { path: '/', sameSite: 'strict' });
    return response;
  }

  if (localDemo && path.startsWith('/api/')) {
    return NextResponse.json({ code: 'LOCAL_DEMO_ONLY' }, { status: 403 });
  }

  if (localDemoEnabled && localDemo && path === '/dashboard') return NextResponse.next();
  
  // Check for Better Auth session cookie
  const sessionToken = 
    request.cookies.get('better-auth.session_token')?.value ||
    request.cookies.get('__Secure-better-auth.session_token')?.value;

  // Redirect legacy /brand to internal /in/brand
  if (path === '/brand' || path === '/brand/') {
    return NextResponse.redirect(new URL('/in/brand', request.url));
  }

  // Redirect unauthenticated /onboarding directly to Founding Client Waitlist
  if (path.startsWith('/onboarding') && !sessionToken) {
    if (path === '/onboarding' && isPaidPlanTier(request.nextUrl.searchParams.get('plan'))) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('mode', 'signup');
      loginUrl.searchParams.set('redirect', path + request.nextUrl.search);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.redirect(new URL('/founding', request.url));
  }

  const isProtectedPath = path.startsWith('/dashboard') || path.startsWith('/in');

  // If trying to access protected route without session token, redirect to /login
  if (isProtectedPath && !sessionToken) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', path);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/onboarding/:path*', '/in', '/in/:path*', '/brand', '/login', '/api/:path*', '/book/:path*'],
};
