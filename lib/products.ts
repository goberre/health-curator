import { Product } from "@/types";

export const PRODUCTS: Product[] = [
    {
        id: "p1",
        name: "프리미엄 멀티비타민 올인원",
        description: "하루 한 알로 챙기는 필수 비타민과 미네랄. 피로 회복과 면역력 증진에 도움을 줄 수 있습니다.",
        price: 35000,
        image: "/images/multivitamin.png",
        rating: 4.8,
        tags: ["피로회복", "활력충전", "면역력"],
        affiliateUrl: "https://link.coupang.com/a/...",
        targetCategory: "Liver & Energy",
        reviewCount: 12503
    },
    {
        id: "p2",
        name: "초임계 알티지 오메가3",
        description: "혈행 개선과 건조한 눈 건강에 도움을 줄 수 있는 고순도 오메가3입니다.",
        price: 42000,
        image: "/images/omega3.png",
        rating: 4.9,
        tags: ["혈행개선", "눈건강", "기억력"],
        affiliateUrl: "https://link.coupang.com/a/...",
        targetCategory: "Blood Pressure",
        reviewCount: 8942
    },
    {
        id: "p3",
        name: "눈에 좋은 루테인 지아잔틴",
        description: "노화로 인해 감소될 수 있는 황반색소밀도를 유지하여 눈 건강에 도움을 줍니다.",
        price: 28000,
        image: "/images/lutein.png",
        rating: 4.7,
        tags: ["눈침침", "노안관리", "황반건강"],
        affiliateUrl: "https://link.coupang.com/a/...",
        targetCategory: "Eye Health",
        reviewCount: 4120
    },
    // Mock Data Expansion
    {
        id: "p4",
        name: "활력 비타민 B 콤플렉스",
        description: "에너지 생성에 필수적인 비타민 B군을 고함량으로 담았습니다.",
        price: 22000,
        image: "/images/multivitamin.png",
        rating: 4.6,
        tags: ["활력", "에너지", "피로"],
        affiliateUrl: "#",
        targetCategory: "Liver & Energy",
        reviewCount: 3200
    },
    {
        id: "p5",
        name: "식물성 알티지 오메가3",
        description: "비린내 걱정 없는 식물성 오메가3로 혈행 건강을 챙기세요.",
        price: 45000,
        image: "/images/omega3.png",
        rating: 4.9,
        tags: ["식물성", "혈행", "임산부추천"],
        affiliateUrl: "#",
        targetCategory: "Blood Pressure",
        reviewCount: 5100
    },
    {
        id: "p6",
        name: "아이클리어 루테인",
        description: "침침한 눈을 선명하게, 루테인과 아스타잔틴 복합 배합.",
        price: 31000,
        image: "/images/lutein.png",
        rating: 4.8,
        tags: ["눈건강", "선명함", "피로"],
        affiliateUrl: "#",
        targetCategory: "Eye Health",
        reviewCount: 2800
    },
    {
        id: "p7",
        name: "파워 밀크씨슬 130",
        description: "간 건강에 도움을 줄 수 있는 밀크씨슬 추출물 130mg 함유.",
        price: 19000,
        image: "/images/multivitamin.png",
        rating: 4.7,
        tags: ["간건강", "회식", "야근"],
        affiliateUrl: "#",
        targetCategory: "Liver & Energy",
        reviewCount: 6700
    },
    {
        id: "p8",
        name: "혈압 건강 코엔자임 Q10",
        description: "높은 혈압 감소와 항산화에 도움을 줄 수 있는 코엔자임 Q10.",
        price: 26000,
        image: "/images/omega3.png",
        rating: 4.8,
        tags: ["혈압", "항산화", "활력"],
        affiliateUrl: "#",
        targetCategory: "Blood Pressure",
        reviewCount: 4500
    },
    {
        id: "p9",
        name: "눈사랑 블루베리 & 루테인",
        description: "자연 유래 블루베리와 루테인으로 눈의 피로를 덜어드립니다.",
        price: 24000,
        image: "/images/lutein.png",
        rating: 4.5,
        tags: ["블루베리", "눈피로", "학생추천"],
        affiliateUrl: "#",
        targetCategory: "Eye Health",
        reviewCount: 1200
    },
    {
        id: "p10",
        name: "종합 활력 마그네슘",
        description: "신경과 근육 기능 유지에 필요한 마그네슘, 활력 충전.",
        price: 15000,
        image: "/images/multivitamin.png",
        rating: 4.6,
        tags: ["마그네슘", "눈떨림", "숙면"],
        affiliateUrl: "#",
        targetCategory: "Liver & Energy",
        reviewCount: 8900
    }
];
