import { NextResponse } from 'next/server';
import { decrypt } from './lib/session';

export async function proxy(req) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = path.startsWith('/admin') && path !== '/admin/login';
  const isPublicRoute = path === '/admin/login';

  const cookie = req.cookies.get('session')?.value;
  const session = cookie ? await decrypt(cookie) : null;

  if (isProtectedRoute && !session?.isAdmin) {
    return NextResponse.redirect(new URL('/admin/login', req.nextUrl));
  }

  if (isPublicRoute && session?.isAdmin) {
    return NextResponse.redirect(new URL('/admin', req.nextUrl));
  }

  return NextResponse.next();
}

// Routes Middleware should not run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
