import { NextResponse, NextRequest } from 'next/server';

const PROTECTED_PREFIX = '/admin';
const LOGIN_PATH = '/admin/login';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Admin sayfaları için JWT cookie kontrolü
    if (pathname.startsWith(PROTECTED_PREFIX) && !pathname.startsWith(LOGIN_PATH)) {
        const token = request.cookies.get('auth_token');
        if (!token) {
            // Token yoksa giriş sayfasına yönlendir
            const loginUrl = new URL(LOGIN_PATH, request.url);
            loginUrl.searchParams.set('from', pathname);
            return NextResponse.redirect(loginUrl);
        }
    }

    // Giriş yapmış kullanıcı tekrar login sayfasına gitmesin
    if (pathname === LOGIN_PATH) {
        const token = request.cookies.get('auth_token');
        if (token) {
            return NextResponse.redirect(new URL('/admin/dashboard', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
