import { LucideIcon, Brain, Eye, Bone, Wind, Activity, PersonStanding, Sparkles } from "lucide-react";

export interface SymptomDetail {
    id: string;
    label: string;
    nuances: string[];
    targetCategory: string; // New: Explicit destination
}

export interface BodyPart {
    id: string;
    icon: LucideIcon;
    label: string;
    details: SymptomDetail[];
}

export const BODY_PARTS_DATA: BodyPart[] = [
    {
        id: "head",
        icon: Brain,
        label: "머리/뇌",
        details: [
            { id: "forehead", label: "이마/관자놀이", nuances: ["지끈거림", "욱신거림", "조이는 느낌", "열감"], targetCategory: "기억력/두뇌" },
            { id: "whole_head", label: "머리 전체", nuances: ["머리 무거움", "어지러움", "멍함", "깨질 듯한 통증"], targetCategory: "기억력/두뇌" },
            { id: "hair", label: "두피/모발", nuances: ["두피 가려움", "탈모 걱정", "뾰루지", "비듬"], targetCategory: "모발/두피" }
        ]
    },
    {
        id: "face",
        icon: Eye,
        label: "눈/코/입",
        details: [
            { id: "eye", label: "눈", nuances: ["침침함", "건조/빡빡함", "충혈", "떨림"], targetCategory: "눈 건강/루테인" },
            { id: "nose", label: "코", nuances: ["콧물/코막힘", "재채기", "건조함", "후비루"], targetCategory: "면역/호흡기" },
            { id: "mouth", label: "입/목구멍", nuances: ["혓바늘", "구취", "목 칼칼함", "이물감"], targetCategory: "면역/호흡기" }
        ]
    },
    {
        id: "neck_shoulder",
        icon: Bone,
        label: "목/어깨/등",
        details: [
            { id: "neck", label: "목덜미", nuances: ["뻐근함", "돌리기 힘듦", "알 배김"], targetCategory: "관절/연골/뼈" },
            { id: "shoulder", label: "어깨", nuances: ["뭉침", "결림", "어깨 무거움", "찌릿함"], targetCategory: "관절/연골/뼈" },
            { id: "back", label: "등/허리", nuances: ["디스크 통증", "일자 허리", "담 걸림"], targetCategory: "관절/연골/뼈" }
        ]
    },
    {
        id: "digest",
        icon: Wind,
        label: "복부/소화기",
        details: [
            { id: "upper_stomach", label: "윗배/명치", nuances: ["속쓰림", "체한 느낌", "타는 듯함", "위액 역류"], targetCategory: "장 건강/유산균" },
            { id: "intestine", label: "아랫배/장", nuances: ["가스 참", "더부룩함", "변비", "설사"], targetCategory: "장 건강/유산균" },
            { id: "navel", label: "배 전체", nuances: ["복통", "팽만감", "차가움"], targetCategory: "장 건강/유산균" }
        ]
    },
    {
        id: "limbs",
        icon: PersonStanding,
        label: "팔/다리/관절",
        details: [
            { id: "joint", label: "무릎/손목 관절", nuances: ["시큰거림", "뚝뚝 소리남", "붓기", "뻣뻣함"], targetCategory: "관절/연골/뼈" },
            { id: "muscle", label: "팔/다리 근육", nuances: ["쥐 남", "저림", "근육통", "하지불안"], targetCategory: "혈압/혈행 개선" }
        ]
    },
    {
        id: "skin_beauty",
        icon: Sparkles,
        label: "✨ 피부/미용",
        details: [
            { id: "dryness", label: "건조/속당김", nuances: ["세안 후 당김", "각질 부각", "화장 들뜸", "푸석함"], targetCategory: "피부 건조/염증" },
            { id: "wrinkle", label: "주름/탄력 저하", nuances: ["눈가/팔자 주름", "피부 처짐", "베개 자국 오래감", "탄력 부족"], targetCategory: "피부 건조/염증" },
            { id: "acne", label: "여드름/트러블", nuances: ["좁쌀 여드름", "화농성 직전", "마스크 트러블", "성인 여드름"], targetCategory: "피부 건조/염증" },
            { id: "tone", label: "기미/미백", nuances: ["기미/주근깨", "다크서클", "칙칙한 톤", "잡티"], targetCategory: "피부 건조/염증" }
        ]
    },
    {
        id: "vitality",
        icon: Activity,
        label: "전신/활력",
        details: [
            { id: "fatigue", label: "피로감", nuances: ["아침에 못 일어남", "만성 피로", "식곤증", "무기력"], targetCategory: "간 피로/활력" },
            { id: "sleep", label: "수면", nuances: ["불면증", "자주 깸", "꿈을 많이 꿈"], targetCategory: "수면/스트레스" },
            { id: "mental", label: "멘탈/스트레스", nuances: ["불안/초조", "우울감", "집중력 저하", "기억력 감퇴"], targetCategory: "수면/스트레스" }
        ]
    }
];
