import { NextResponse } from "next/server";
import OpenAI from "openai";
import { PRODUCTS } from "@/lib/products";

// Initialize OpenAI client (will fail gracefully if no key)
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "mock-key",
});

const SYSTEM_PROMPT = `
당신은 20년 경력의 건강 관리 전문가 '헬스 큐레이터'입니다.
사용자의 상태를 듣고, 친절하고 전문적으로 상담하며, 필요한 영양소를 제안해야 합니다.

다음 규칙을 따르세요:
1. 답변은 한국어로 짧고 간결하게(3문장 이내) 하세요.
2. 톤앤매너: 전문적이지만 따뜻한 헬스 코치 느낌. (~해요, ~합니다 체 사용)
3. 사용자가 상태를 말하면, 1~2가지 추가 질문을 통해 상태를 구체화하세요.
4. 충분한 정보가 모였다고 판단되면, [ANALYSIS_COMPLETE] 라고 문장 끝에 표기하고, 
   (단, 절대 '진단', '치료', '처방'이라는 단어를 사용하지 마세요. 대신 '분석', '관리', '추천'을 사용하세요.)
`;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();
        const lastMessage = messages[messages.length - 1];

        // Mock Response Logic (if no API key or specifically requested)
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "mock-key") {
            // Simple Keyword Matching for MVP
            const content = lastMessage.content;
            let reply = "좀 더 자세히 말씀해 주시겠어요? 언제부터 그러셨나요?";
            let diagnosisComplete = false;
            let diagnosis = null;

            if (content.includes("피곤") || content.includes("힘들")) {
                reply = "저런, 만성 피로가 의심되는군요. 수면은 충분히 취하고 계신가요?";
            } else if (content.includes("눈") || content.includes("침침")) {
                reply = "눈 건강이 걱정되시는군요. 최근 스마트폰이나 모니터를 많이 보셨나요?";
            } else if (content.includes("네") || content.includes("맞아")) {
                // Assume simulation end for demo flow
                reply = "네, 알겠습니다. 현재 상태를 분석하여 맞춤 제안을 준비했습니다. 잠시만 기다려주세요.";
                diagnosisComplete = true;

                // Mock Diagnosis Result
                diagnosis = {
                    status: "CAUTION", // Yellow
                    summary: "만성 피로 및 눈 건강 저하 관리 필요",
                    nutrients_needed: ["Vitamin B", "Lutein"],
                    recommended_products: [PRODUCTS[0], PRODUCTS[2]] // Multivitamin & Lutein
                };
            }

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            return NextResponse.json({
                message: reply,
                diagnosisComplete,
                diagnosis
            });
        }

        // Real OpenAI logic (Simplified for MVP)
        // Note: For real implementation, we would use tool calling to return structured diagnosis
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                ...messages
            ],
        });

        return NextResponse.json({
            message: completion.choices[0].message.content,
            diagnosisComplete: false // Handling real API termination is complex, fallback to mock for now or implement parsing
        });

    } catch (error) {
        console.error("Chat API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
