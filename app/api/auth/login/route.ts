import { SignJWT } from 'jose';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// 1분 내 5회 초과 시 잠금 (서버 재시작 시 초기화됨)
const rateLimitMap = new Map<string, { count: number; lastAttempt: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000;
const MAX_ATTEMPTS = 5;

export async function POST(request: Request) {
    try {
        const { pin } = await request.json();

        const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
        const now = Date.now();
        const record = rateLimitMap.get(ip) || { count: 0, lastAttempt: 0 };

        if (now - record.lastAttempt > RATE_LIMIT_WINDOW) {
            record.count = 0;
            record.lastAttempt = now;
        }

        if (record.count >= MAX_ATTEMPTS) {
            return NextResponse.json(
                { success: false, message: '로그인 시도가 너무 많습니다. 1분 후 다시 시도해주세요.' },
                { status: 429 }
            );
        }

        record.count++;
        record.lastAttempt = now;
        rateLimitMap.set(ip, record);

        const correctPin = process.env.ADMIN_PASSWORD;
        if (!correctPin) {
            console.error('[Auth] ADMIN_PASSWORD 환경 변수가 설정되지 않았습니다.');
            return NextResponse.json({ success: false, message: '서버 설정 오류' }, { status: 500 });
        }

        if (pin !== correctPin) {
            return NextResponse.json({ success: false, message: '비밀번호가 올바르지 않습니다.' }, { status: 401 });
        }

        rateLimitMap.delete(ip);

        const secret = new TextEncoder().encode(
            process.env.JWT_SECRET || (() => { throw new Error('JWT_SECRET 환경 변수가 없습니다.'); })()
        );
        const token = await new SignJWT({ role: 'admin' })
            .setProtectedHeader({ alg: 'HS256' })
            .setIssuedAt()
            .setExpirationTime('24h')
            .sign(secret);

        const cookieStore = await cookies();
        cookieStore.set('admin_session', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/',
            maxAge: 60 * 60 * 24,
        });

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error('[Auth] Login Error:', error);
        return NextResponse.json({ success: false, message: '서버 오류가 발생했습니다.' }, { status: 500 });
    }
}
