// 라이프스타일 Gap Filling 질문 데이터
// 습관을 바꾸지 않고 부족한 영양소를 채워주는 논리

export interface LifestyleOption {
    id: string;
    label: string;
    keywords: string[];  // 결과 분석에 사용될 키워드
}

export interface LifestyleQuestion {
    id: 'sunlight' | 'caffeine' | 'seafood' | 'vegetable';
    icon: string;
    question: string;
    options: LifestyleOption[];
}

export const LIFESTYLE_QUESTIONS: LifestyleQuestion[] = [
    {
        id: 'sunlight',
        icon: '☀️',
        question: '하루 중 햇빛을 직접 쬐는 시간은 얼마나 되시나요?',
        options: [
            {
                id: 'good',
                label: '1시간 이상 (야외 활동 많음)',
                keywords: []
            },
            {
                id: 'bad',
                label: '30분 미만 (출퇴근/등하교 때 잠깐)',
                keywords: ['비타민D 결핍 경고']
            },
            {
                id: 'critical',
                label: '거의 없음 (하루 종일 실내)',
                keywords: ['비타민D 초고함량 필요', '실내 활동']
            }
        ]
    },
    {
        id: 'caffeine',
        icon: '☕',
        question: '하루에 커피(카페인 음료)를 몇 잔 정도 드시나요?',
        options: [
            {
                id: 'none',
                label: '마시지 않음',
                keywords: []
            },
            {
                id: 'moderate',
                label: '하루 1~2잔 (적당히 즐김)',
                keywords: []
            },
            {
                id: 'high',
                label: '하루 3잔 이상 (습관적으로 마심)',
                keywords: ['마그네슘/미네랄 고갈 심각', '카페인 섭취']
            }
        ]
    },
    {
        id: 'seafood',
        icon: '🐟',
        question: '일주일에 등푸른 생선(고등어, 연어 등)을 몇 번 드시나요?',
        options: [
            {
                id: 'good',
                label: '주 2회 이상 꾸준히 섭취',
                keywords: []
            },
            {
                id: 'bad',
                label: '주 1회 정도',
                keywords: ['오메가3 보충 권장']
            },
            {
                id: 'critical',
                label: '거의 먹지 않음 (월 1~2회 미만)',
                keywords: ['오메가3 필수 섭취 대상', '생선부족']
            }
        ]
    },
    {
        id: 'vegetable',
        icon: '🥦',
        question: '식사 때마다 나물이나 샐러드 같은 채소를 챙겨 드시나요?',
        options: [
            {
                id: 'good',
                label: '매 끼니 풍부하게 먹음',
                keywords: []
            },
            {
                id: 'bad',
                label: '하루 한 번 정도 먹음',
                keywords: ['종합비타민 필요']
            },
            {
                id: 'critical',
                label: '거의 고기/탄수화물 위주',
                keywords: ['종합비타민/식이섬유 부족', '야채부족']
            }
        ]
    }
];

// 라이프스타일 ID로 질문 찾기
export function getLifestyleQuestion(id: string): LifestyleQuestion | undefined {
    return LIFESTYLE_QUESTIONS.find(q => q.id === id);
}
