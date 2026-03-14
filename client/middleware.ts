import { NextResponse, NextRequest } from 'next/server';

// Middleware artık sadece genel amaçlı kullanılıyor.
// Admin auth kontrolü client-side (layout.tsx) tarafında yapılır,
// çünkü cross-domain (Vercel) ortamında HttpOnly cookie güvenilir değildir.

export function middleware(request: NextRequest) {
    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
