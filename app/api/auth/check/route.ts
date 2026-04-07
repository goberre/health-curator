import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('admin_session')?.value;

        if (!token) {
            return NextResponse.json({ authenticated: false });
        }

        const secret = new TextEncoder().encode(
            process.env.JWT_SECRET || (() => { throw new Error('JWT_SECRET 없음'); })()
        );
        await jwtVerify(token, secret);

        return NextResponse.json({ authenticated: true });
    } catch {
        return NextResponse.json({ authenticated: false });
    }
}
