import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const PROTECTED_ADMIN_PATHS = ['/admin'];
const PROTECTED_API_PATHS = [
    '/api/admin',
    '/api/seo',
    '/api/upload',
];

async function isAuthenticated(request: NextRequest): Promise<boolean> {
    const token = request.cookies.get('admin_session')?.value;
    if (!token) return false;
    try {
        const secret = new TextEncoder().encode(
            process.env.JWT_SECRET || (() => { throw new Error('JWT_SECRET 없음'); })()
        );
        await jwtVerify(token, secret);
        return true;
    } catch {
        return false;
    }
}

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // 인증 API 자체는 항상 허용
    if (pathname.startsWith('/api/auth')) {
        return NextResponse.next();
    }

    const isAdminPage = PROTECTED_ADMIN_PATHS.some(p => pathname.startsWith(p));
    const isProtectedApi = PROTECTED_API_PATHS.some(p => pathname.startsWith(p));

    // 광고 API: GET은 공개, 나머지(POST/PUT/DELETE)는 인증 필요
    const isAdsWrite = pathname === '/api/ads' && request.method !== 'GET';

    if (!isAdminPage && !isProtectedApi && !isAdsWrite) {
        return NextResponse.next();
    }

    const authed = await isAuthenticated(request);

    // 보호된 API → 미인증 시 401
    if ((isProtectedApi || isAdsWrite) && !authed) {
        return NextResponse.json(
            { success: false, message: '인증이 필요합니다.' },
            { status: 401 }
        );
    }

    // 관리자 페이지 → 미인증 시 로그인 폼 표시를 위해 렌더 허용
    // (실제 데이터 API는 위에서 401로 차단됨)
    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/api/:path*'],
};
