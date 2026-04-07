import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const USER_AGENTS = [
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:109.0) Gecko/20100101 Firefox/118.0",
];

function getRandomUserAgent() {
    return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

export async function POST(request: NextRequest) {
    try {
        const { url } = await request.json();

        if (!url) {
            return NextResponse.json({ success: false, message: "URL is required" }, { status: 400 });
        }

        // Safety Protocol 1: Random User Agent
        // Safety Protocol 2: HEAD Request first (Lightweight)
        // Safety Protocol 3: 5s Timeout

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s Strict Timeout

        try {
            const response = await fetch(url, {
                method: 'GET', // HEAD is often blocked by WAFs
                headers: {
                    'User-Agent': getRandomUserAgent(),
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
                    'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7',
                    'Referer': 'https://www.google.com/',
                    'Upgrade-Insecure-Requests': '1',
                    'Sec-Fetch-Site': 'none',
                    'Sec-Fetch-Mode': 'navigate',
                    'Sec-Fetch-User': '?1',
                    'Sec-Fetch-Dest': 'document',
                },
                signal: controller.signal,
                redirect: 'follow',
            });

            clearTimeout(timeoutId);

            const status = response.status;

            // Analyze Status
            if (status === 200) {
                return NextResponse.json({ status: 'alive', code: 200 });
            } else if (status === 404) {
                return NextResponse.json({ status: 'dead', code: 404 });
            } else if (status === 403 || status === 429 || status === 503) {
                // Rate Limited or Blocked
                return NextResponse.json({ status: 'blocked', code: status });
            } else {
                return NextResponse.json({ status: 'alive', code: status }); // Treat others as alive-ish (500 might be temporary)
            }

        } catch (fetchError: any) {
            clearTimeout(timeoutId);
            if (fetchError.name === 'AbortError') {
                return NextResponse.json({ status: 'dead', code: 408 }); // Timeout treated as dead/slow
            }
            // Network error (DNS, etc)
            console.error("Fetch Error:", fetchError);
            return NextResponse.json({ status: 'dead', code: 500 });
        }

    } catch (error) {
        console.error("Verification Error:", error);
        return NextResponse.json({ success: false, error: "Internal Error" }, { status: 500 });
    }
}
