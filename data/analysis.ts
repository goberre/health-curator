import { AnalysisContent } from "@/types";

// Map from "Symptom Nuance" string to Analysis Content
export const ANALYSIS_DATABASE: Record<string, AnalysisContent> = {
    // --- 1. HEAD (Brain & Scalp) ---
    "지끈거림": {
        symptom: "지끈거리는 편두통",
        analysis: "혈관성 두통의 일종으로, 스트레스나 수면 부족으로 인해 뇌혈관이 수축·이완하며 신경을 자극하는 상태입니다.",
        recommendation: {
            nutrient: "마그네슘 & 코엔자임Q10",
            reason: "마그네슘은 혈관과 근육을 이완시켜 두통을 완화하며, 코엔자임Q10은 혈압 조절과 에너지 대사를 돕습니다.",
            product_ids: ["p1"],
            category: "Brain & Memory"
        }
    },
    "욱신거림": {
        symptom: "맥박이 뛰는 듯한 두통",
        analysis: "혈액 순환의 급격한 변화나 신경 과민으로 인해 머리가 욱신거리는 증상입니다.",
        recommendation: {
            nutrient: "마그네슘 & 비타민 B2",
            reason: "신경 과민을 진정시키고 미토콘드리아 기능을 돕는 비타민 B2와 마그네슘 섭취가 권장됩니다.",
            product_ids: ["p1"],
            category: "Brain & Memory"
        }
    },
    "조이는 느낌": {
        symptom: "긴장성 두통",
        analysis: "근육이 과도하게 긴장하여 머리 전체를 띠로 두른 듯 조이는 느낌입니다. 주로 목/어깨 결림과 동반됩니다.",
        recommendation: {
            nutrient: "L-테아닌 & 마그네슘",
            reason: "긴장된 근육을 이완시키고 알파파를 발생시켜 스트레스를 줄이는 테아닌이 도움을 줄 수 있습니다.",
            product_ids: ["p4"],
            category: "Sleep & Stress"
        }
    },
    "열감": {
        symptom: "상열감 및 뇌압 상승",
        analysis: "자율신경 불균형이나 고혈압 조짐으로 인해 머리로 열이 몰리는 증상일 수 있습니다.",
        recommendation: {
            nutrient: "오메가3 & 코엔자임Q10",
            reason: "혈행을 개선하여 머리로 몰린 혈류를 전신으로 순환시키고 혈압을 안정화해야 합니다.",
            product_ids: ["p2"],
            category: "Blood Pressure"
        }
    },
    "머리 무거움": {
        symptom: "머리가 무거운 브레인 포그",
        analysis: "뇌에 산소 공급이 원활하지 않거나, 만성 피로로 인해 인지 기능이 둔화된 상태입니다.",
        recommendation: {
            nutrient: "비타민 B군 & 홍삼",
            reason: "신경계에 에너지를 공급하는 비타민 B군과 뇌 혈류량을 늘리는 홍삼이 필요합니다.",
            product_ids: ["p1"],
            category: "Liver & Energy"
        }
    },
    "어지러움": {
        symptom: "어지럼증 및 빈혈 기운",
        analysis: "기립성 저혈압이나 빈혈, 혹은 이석증 등 밸런스 기관의 일시적 장애일 가능성이 있습니다.",
        recommendation: {
            nutrient: "철분 & 엽산",
            reason: "혈액 생성을 돕는 철분과 엽산을 보충하여 뇌로 가는 산소 공급을 원활하게 해야 합니다.",
            product_ids: ["p1"],
            category: "Blood Pressure"
        }
    },
    "멍함": {
        symptom: "집중력 저하와 멍함",
        analysis: "도파민 등 신경 전달 물질의 활동이 저하되어 멍하고 집중이 안 되는 상태입니다.",
        recommendation: {
            nutrient: "식물성 오메가3 (DHA)",
            reason: "뇌 세포막을 구성하는 DHA를 섭취하여 뇌 신경 전달 효율을 높이는 것이 좋습니다.",
            product_ids: ["p2"],
            category: "Brain & Memory"
        }
    },
    "깨질 듯한 통증": {
        symptom: "극심한 두통",
        analysis: "즉각적인 휴식이 필요한 상태이며, 혈관/신경의 급격한 자극이 원인일 수 있습니다. (지속 시 내원 필요)",
        recommendation: {
            nutrient: "액상 마그네슘 & 진정 허브",
            reason: "빠른 흡수를 돕는 액상 타입 미네랄과 신경 안정을 돕는 허브 성분이 필요합니다.",
            product_ids: ["p1"],
            category: "Brain & Memory"
        }
    },
    "두피 가려움": {
        symptom: "두피 소양증",
        analysis: "두피가 건조하거나 염증 반응으로 인해 가려움증이 발생하는 상태입니다.",
        recommendation: {
            nutrient: "비오틴 & 유산균",
            reason: "비오틴은 두피 조직을 튼튼하게 하고, 유산균은 면역 과민 반응을 줄여 가려움을 완화합니다.",
            product_ids: ["p1"],
            category: "Hair & Scalp"
        }
    },
    "탈모 걱정": {
        symptom: "모발 가늘어짐 및 탈모",
        analysis: "모낭에 영양 공급이 부족하거나 호르몬 영향으로 모발 탈락이 증가하는 징후입니다.",
        recommendation: {
            nutrient: "맥주효모 & 비오틴",
            reason: "단백질 합성을 돕는 비오틴과 모발 필수 아미노산이 풍부한 맥주효모 섭취가 필수적입니다.",
            product_ids: ["p1"],
            category: "Hair & Scalp"
        }
    },
    "뾰루지": {
        symptom: "두피 트러블",
        analysis: "피지 분비 과다나 세균 감염으로 인한 지루성 두피염의 가능성이 있습니다.",
        recommendation: {
            nutrient: "아연 & 판토텐산",
            reason: "아연은 염증을 억제하고 판토텐산(B5)은 피지 분비를 조절하여 트러블을 줄입니다.",
            product_ids: ["p1"],
            category: "Hair & Scalp"
        }
    },
    "비듬": {
        symptom: "각질 및 비듬",
        analysis: "두피 유수분 밸런스가 깨져 각질이 과도하게 생성되는 상태입니다.",
        recommendation: {
            nutrient: "비타민 A & 오메가3",
            reason: "두피 점막을 건강하게 유지하고 건조함을 막는 지용성 비타민과 지방산 섭취가 필요합니다.",
            product_ids: ["p2"],
            category: "Hair & Scalp"
        }
    },

    // --- 2. FACE (Eye, Nose, Mouth) ---
    "침침함": {
        symptom: "노안 및 시야 흐림",
        analysis: "수정체 조절력 저하로 인한 초기 노안 증상입니다.",
        recommendation: {
            nutrient: "루테인 & 지아잔틴",
            reason: "황반 색소 밀도를 유지하여 중심 시력을 보호하고 노화로 인한 시력 저하를 막습니다.",
            product_ids: ["p3"],
            category: "Eye Health"
        }
    },
    "건조/빡빡함": {
        symptom: "안구 건조증",
        analysis: "눈물층이 파괴되어 눈이 뻑뻑하고 이물감이 느껴지는 상태입니다.",
        recommendation: {
            nutrient: "rTG 오메가3 & 비타민 A",
            reason: "눈물층의 기름막을 형성하여 수분 증발을 막고 점막을 촉촉하게 유지합니다.",
            product_ids: ["p2"],
            category: "Eye Health"
        }
    },
    "충혈": {
        symptom: "눈의 피로 및 충혈",
        analysis: "간 피로가 눈으로 나타나거나, 미세 혈관이 확장된 상태입니다.",
        recommendation: {
            nutrient: "밀크씨슬 & 아스타잔틴",
            reason: "간 기능을 개선하여 눈의 피로를 덜고, 강력한 항산화제인 아스타잔틴으로 눈 혈류를 개선합니다.",
            product_ids: ["p1"],
            category: "Liver & Energy"
        }
    },
    "떨림": {
        symptom: "눈 밑 떨림",
        analysis: "전해질 부족이나 신경 과흥분으로 인한 근육 경련입니다.",
        recommendation: {
            nutrient: "고함량 마그네슘",
            reason: "신경 전달을 정상화하고 근육 경련을 진정시키는 마그네슘 보충이 시급합니다.",
            product_ids: ["p1"],
            category: "Brain & Memory"
        }
    },
    "콧물/코막힘": {
        symptom: "비염 및 코막힘",
        analysis: "비강 점막이 붓거나 과도한 분비물로 호흡이 불편한 상태입니다.",
        recommendation: {
            nutrient: "프로폴리스 & 아연",
            reason: "천연 항생제인 프로폴리스가 구강/비강 내 항균 작용을 하여 염증을 가라앉힙니다.",
            product_ids: ["p1"],
            category: "Immune Support"
        }
    },
    "재채기": {
        symptom: "호흡기 과민 반응",
        analysis: "외부 자극(먼지, 꽃가루)에 대해 호흡기가 과민하게 반응하고 있습니다.",
        recommendation: {
            nutrient: "다래추출물 & 유산균",
            reason: "면역 과민 반응을 조절하여 불필요한 알레르기 반응을 줄여줍니다.",
            product_ids: ["p1"],
            category: "Immune Support"
        }
    },
    "건조함": {
        symptom: "비강 건조",
        analysis: "코 점막이 말라 딱지가 생기고 숨쉬기 답답한 상태입니다.",
        recommendation: {
            nutrient: "비타민 A & 베타카로틴",
            reason: "점막 세포의 재생을 돕고 수분 유지 능력을 키워줍니다.",
            product_ids: ["p1"],
            category: "Immune Support"
        }
    },
    "후비루": {
        symptom: "후비루 및 가래",
        analysis: "콧물이 목 뒤로 넘어가며 불쾌감을 주고 기침을 유발합니다.",
        recommendation: {
            nutrient: "브로멜라인 & 도라지",
            reason: "점액을 묽게 하여 배출을 돕고 기관지 염증을 완화하는 성분이 필요합니다.",
            product_ids: ["p1"],
            category: "Immune Support"
        }
    },
    "혓바늘": {
        symptom: "구내염 및 혓바늘",
        analysis: "면역력이 저하되고 비타민이 부족하여 점막에 염증이 생긴 상태입니다.",
        recommendation: {
            nutrient: "비타민 B12 & 비타민 C",
            reason: "점막 재생을 촉진하는 비타민 B군과 면역력을 높이는 비타민 C 섭취가 필요합니다.",
            product_ids: ["p1"],
            category: "Immune Support"
        }
    },
    "구취": {
        symptom: "구취 및 소화 불량",
        analysis: "구강 내 원인보다는 위장 소화 기능 저하로 인해 냄새가 올라올 수 있습니다.",
        recommendation: {
            nutrient: "유산균 & 매실효소",
            reason: "장내 유해균을 억제하고 소화를 도와 속에서 올라오는 냄새를 잡아야 합니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "목 칼칼함": {
        symptom: "인후통 초기",
        analysis: "목 점막이 건조하거나 바이러스에 노출되어 따끔거리는 상태입니다.",
        recommendation: {
            nutrient: "프로폴리스 스프레이 & 아연",
            reason: "환부에 직접 작용하는 프로폴리스와 면역 세포 분열을 돕는 아연이 유효합니다.",
            product_ids: ["p1"],
            category: "Immune Support"
        }
    },
    "이물감": {
        symptom: "매핵기 (목 이물감)",
        analysis: "역류성 식도염이나 스트레스로 인해 목에 무언가 걸린 듯한 느낌입니다.",
        recommendation: {
            nutrient: "양배추 추출물 (비타민 U) & 마그네슘",
            reason: "위산 역류를 막고 식도 괄약근의 긴장을 완화해야 합니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },

    // --- 3. NECK/SHOULDER/BACK (Orthopedic) ---
    "뻐근함": {
        symptom: "근육 경직",
        analysis: "나쁜 자세로 인해 근육이 짧아지고 혈류가 정체된 상태입니다.",
        recommendation: {
            nutrient: "마그네슘 & 비타민 E",
            reason: "마그네슘은 천연 근육 이완제이며, 비타민 E는 말초 혈행을 돕습니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },
    "돌리기 힘듦": {
        symptom: "목 디스크 초기/경추 긴장",
        analysis: "경추 주변 인대가 염증으로 굳어져 가동 범위가 줄어든 상태입니다.",
        recommendation: {
            nutrient: "MSM (식이유황) & 콜라겐",
            reason: "MSM은 염증과 통증을 줄여주며 인대 조직의 유연성을 돕습니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },
    "알 배김": {
        symptom: "젖산 축적",
        analysis: "과도한 활동이나 긴장으로 근육 내 피로 물질이 쌓였습니다.",
        recommendation: {
            nutrient: "구연산 & 마그네슘",
            reason: "젖산 분해를 돕는 유기산과 근육 휴식을 돕는 미네랄이 필요합니다.",
            product_ids: ["p1"],
            category: "Liver & Energy"
        }
    },
    "뭉침": {
        symptom: "승모근 뭉침",
        analysis: "스트레스와 긴장으로 어깨 근육이 단단하게 굳은 상태입니다.",
        recommendation: {
            nutrient: "테아닌 & 고용량 마그네슘",
            reason: "심리적 긴장을 푸는 테아닌과 육체적 긴장을 푸는 마그네슘의 시너지가 필요합니다.",
            product_ids: ["p4"],
            category: "Sleep & Stress"
        }
    },
    "결림": {
        symptom: "근막통증증후군",
        analysis: "근육을 감싼 막이 유착되어 찌르는 듯한 통증을 유발합니다.",
        recommendation: {
            nutrient: "오메가3 & 커큐민",
            reason: "강력한 항염 작용을 하는 커큐민과 혈류를 개선하는 오메가3가 권장됩니다.",
            product_ids: ["p2"],
            category: "Bone & Joint"
        }
    },
    "어깨 무거움": {
        symptom: "어깨 짓눌림",
        analysis: "만성 피로 누적으로 인해 어깨가 돌덩이처럼 무거운 상태입니다.",
        recommendation: {
            nutrient: "UDCA & 비타민 B군",
            reason: "간의 해독 작용을 돕는 UDCA와 에너지 대사를 돕는 비타민이 피로 곰을 걷어냅니다.",
            product_ids: ["p1"],
            category: "Liver & Energy"
        }
    },
    "찌릿함": {
        symptom: "신경 눌림",
        analysis: "굳은 근육이나 뼈가 신경을 건드려 전기가 통하는 듯한 통증입니다.",
        recommendation: {
            nutrient: "비타민 B12 (신경비타민)",
            reason: "손상된 신경 세포를 복구하고 통증을 완화하는 신경 비타민 섭취가 중요합니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },
    "디스크 통증": {
        symptom: "척추 디스크 압박",
        analysis: "척추 뼈 사이의 완충재(디스크)가 밀려나와 염증을 일으키는 상태입니다.",
        recommendation: {
            nutrient: "콘드로이친 & 보스웰리아",
            reason: "연골 탄성을 유지하는 콘드로이친과 염증 차단에 효과적인 보스웰리아가 습니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },
    "일자 허리": {
        symptom: "척추 정렬 불량",
        analysis: "허리의 C자 커브가 무너져 충격 흡수가 안 되는 상태입니다.",
        recommendation: {
            nutrient: "칼슘 & 콜라겐",
            reason: "뼈의 강도를 높이는 칼슘과 척추 주변 인대를 튼튼하게 하는 콜라겐이 필요합니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },
    "담 걸림": {
        symptom: "급성 근육 경련",
        analysis: "갑작스러운 움직임이나 찬 기운으로 인해 근육이 수축되어 움직이지 못하는 상태입니다.",
        recommendation: {
            nutrient: "칼슘-마그네슘 복합제",
            reason: "근육의 수축과 이완 밸런스를 즉각적으로 잡아주어야 합니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },

    // --- 4. DIGEST (Gut) ---
    "속쓰림": {
        symptom: "위산 과다/속쓰림",
        analysis: "위 점막이 자극받거나 위산이 식도로 역류하여 타는 듯한 통증이 발생합니다.",
        recommendation: {
            nutrient: "감초추출물 & 알긴산",
            reason: "위 점막을 코팅하여 보호하고 헬리코박터균을 억제하는 감초 성분이 효과적입니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "체한 느낌": {
        symptom: "기능성 소화불량",
        analysis: "위장 운동이 저하되어 음식물이 오래 머물며 답답함을 유발합니다.",
        recommendation: {
            nutrient: "소화효소 (효소 식품)",
            reason: "부족한 소화 효소를 외부에서 보충하여 위장의 부담을 줄여주어야 합니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "타는 듯함": {
        symptom: "위염 증상",
        analysis: "위벽에 염증이 생겨 자극적인 음식에 민감하게 반응하는 상태입니다.",
        recommendation: {
            nutrient: "비타민 U (양배추)",
            reason: "위 점막 재생 인자인 비타민 U가 풍부하여 상처 난 위벽을 치유합니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "위액 역류": {
        symptom: "역류성 식도염",
        analysis: "하부 식도 괄약근이 느슨해져 자다 가도 위산이 넘어오는 상태입니다.",
        recommendation: {
            nutrient: "매스틱검 & 알로에",
            reason: "위산 분비를 조절하고 식도 점막을 진정시키는 성분이 필요합니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "가스 참": {
        symptom: "복부 팽만",
        analysis: "장내 유해균이 가스를 과도하게 생성하여 배가 빵빵해지는 증상입니다.",
        recommendation: {
            nutrient: "유산균 (프로바이오틱스)",
            reason: "유익균을 늘려 유해균의 가스 생성을 억제하고 장 환경을 개선해야 합니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "더부룩함": {
        symptom: "소화 지연",
        analysis: "담즙 분비가 원활하지 않아 기름진 음식 소화가 어려운 상태일 수 있습니다.",
        recommendation: {
            nutrient: "밀크씨슬 & 아티초크",
            reason: "담즙 분비를 촉진하여 지방 소화를 돕고 더부룩함을 해소합니다.",
            product_ids: ["p1"],
            category: "Liver & Energy"
        }
    },
    "변비": {
        symptom: "배변 활동 원활하지 않음",
        analysis: "장 연동 운동이 부족하거나 수분이 부족하여 배변이 힘든 상태입니다.",
        recommendation: {
            nutrient: "식이섬유 & 차전자피",
            reason: "변의 부피를 늘리고부드럽게 하여 배출을 돕는 식이섬유 섭취가 필수입니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "설사": {
        symptom: "과민성 장 증후군",
        analysis: "장 점막이 예민하여 수분 흡수를 못 하고 내보내는 상태입니다.",
        recommendation: {
            nutrient: "보울라디 효모균 & 아연",
            reason: "장 점막을 안정시키고 설사를 멎게 하는 특수 유산균과 아연이 도움이 됩니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "복통": {
        symptom: "배앓이",
        analysis: "장 경련이나 냉증으로 인해 배가 아픈 증상입니다.",
        recommendation: {
            nutrient: "유산균 & 캐모마일",
            reason: "경련을 진정시키고 장을 따뜻하게 하는 허브와 유산균이 좋습니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "팽만감": {
        symptom: "가스형 과민성 대장",
        analysis: "FODMAP(발효당) 섭취 시 가스가 차기 쉬운 장 환경입니다.",
        recommendation: {
            nutrient: "저FODMAP 유산균",
            reason: "가스를 유발하지 않는 균주로 구성된 유산균 섭취가 중요합니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },
    "차가움": {
        symptom: "복부 냉증",
        analysis: "혈액 순환이 복부까지 닿지 않아 장 기능이 떨어진 상태입니다.",
        recommendation: {
            nutrient: "생강추출물 & 효소",
            reason: "신진대사를 높여 열을 내는 생강 성분과 소화를 돕는 효소가 필요합니다.",
            product_ids: ["p1"],
            category: "Gut Health"
        }
    },

    // --- 5. LIMBS (Joints/Muscles/Skin) ---
    "시큰거림": {
        symptom: "관절 염증",
        analysis: "관절 사이에 염증 물질이 쌓여 시큰거리는 통증을 유발합니다.",
        recommendation: {
            nutrient: "MSM & 초록입홍합",
            reason: "강력한 천연 항염제인 초록입홍합 오일과 MSM이 염증을 잡습니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },
    "뚝뚝 소리남": {
        symptom: "관절 마찰음",
        analysis: "관절 윤활액이 부족하여 뼈끼리 부딪히거나 인대가 튀는 소리입니다.",
        recommendation: {
            nutrient: "히알루론산 & 글루코사민",
            reason: "관절 윤활유 역할을 하는 히알루론산을 보충해 마찰을 줄여야 합니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },
    "붓기": {
        symptom: "관절 부종",
        analysis: "손상된 조직을 복구하기 위해 체액이 몰려 붓는 현상입니다.",
        recommendation: {
            nutrient: "심황(터메릭) & 브로멜라인",
            reason: "부종을 빼고 통증을 가라앉히는 천연 소염 성분이 유효합니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },
    "뻣뻣함": {
        symptom: "조조 강직",
        analysis: "아침에 관절이 굳어 펴지지 않는 류마티스 관절염 의심 증상일 수 있습니다.",
        recommendation: {
            nutrient: "오메가3 & 비타민 D",
            reason: "자가면역 반응을 조절하고 염증 수치를 낮추는 오메가3가 필수적입니다.",
            product_ids: ["p2"],
            category: "Bone & Joint"
        }
    },
    "쥐 남": {
        symptom: "근육 경련 (쥐)",
        analysis: "혈액 순환 장애나 전해질 불균형으로 근육이 수축된 채 풀리지 않는 것입니다.",
        recommendation: {
            nutrient: "마그네슘 & 칼륨",
            reason: "근육 이완을 돕는 마그네슘과 체내 수분 밸런스를 맞추는 전해질 섭취가 필요합니다.",
            product_ids: ["p1"],
            category: "Bone & Joint"
        }
    },
    "저림": {
        symptom: "혈행 장애 및 저림",
        analysis: "말초 신경까지 혈액이 원활하게 도달하지 못해 손발이 저린 상태입니다.",
        recommendation: {
            nutrient: "은행잎추출물 & 오메가3",
            reason: "모세혈관을 확장하고 혈 액 점도를 낮춰 끝까지 피가 돌게 해야 합니다.",
            product_ids: ["p2"],
            category: "Blood Pressure"
        }
    },
    "근육통": {
        symptom: "근육 피로",
        analysis: "근섬유의 미세 손상이나 염증으로 통증이 지속되는 상태입니다.",
        recommendation: {
            nutrient: "단백질(프로틴) & 타우린",
            reason: "근육 회복 재료인 단백질과 피로 회복을 돕는 타우린이 회복을 앞당깁니다.",
            product_ids: ["p1"],
            category: "Liver & Energy"
        }
    },
    "하지불안": {
        symptom: "하지불안증후군",
        analysis: "철분 부족이나 도파민 불균형으로 다리에 벌레가 기어가는 듯한 느낌이 듭니다.",
        recommendation: {
            nutrient: "철분 & 엽산 & 마그네슘",
            reason: "철분은 도파민 생성에 필수적이며, 마그네슘은 신경을 안정시킵니다.",
            product_ids: ["p1"],
            category: "Brain & Memory"
        }
    },
    "건선": {
        symptom: "자가면역성 피부 질환",
        analysis: "면역 세포가 피부를 공격하여 각질이 과도하게 쌓이는 상태입니다.",
        recommendation: {
            nutrient: "비타민 D & 유산균",
            reason: "면역 조절 기능을 하는 비타민 D와 장-피부 축을 개선하는 유산균이 핵심입니다.",
            product_ids: ["p1"],
            category: "Skin Health"
        }
    },
    "아토피": {
        symptom: "아토피 피부염",
        analysis: "피부 장벽이 무너져 외부 자극에 과민하게 반응하고 가려운 상태입니다.",
        recommendation: {
            nutrient: "감마리놀렌산 (달맞이꽃종자유)",
            reason: "피부 염증을 억제하고 장벽을 튼튼하게 하는 필수 지방산 섭취가 필요합니다.",
            product_ids: ["p2"],
            category: "Skin Health"
        }
    },
    "두드러기": {
        symptom: "알레르기성 두드러기",
        analysis: "히스타민 분비 과다로 피부가 부풀어 오르는 면역 과민 반응입니다.",
        recommendation: {
            nutrient: "케르세틴 & 비타민 C",
            reason: "천연 항히스타민제인 케르세틴이 알레르기 반응을 줄여줍니다.",
            product_ids: ["p1"],
            category: "Immune Support"
        }
    },
    "피부 가려움": {
        symptom: "피부 건조증",
        analysis: "피부 속 수분을 잡아두는 힘(보습 인자)이 부족해 가려움이 발생합니다.",
        recommendation: {
            nutrient: "히알루론산 & 세라마이드",
            reason: "피부 속 수분을 채우는 히알루론산과 수분 증발을 막는 세라마이드가 필요합니다(먹는 세라마이드).",
            product_ids: ["p1"],
            category: "Skin Health"
        }
    },

    // --- 6. VITALITY (Energy/Sleep/Mental) ---
    "아침에 못 일어남": {
        symptom: "부신 피로",
        analysis: "스트레스 호르몬을 조절하는 부신이 지쳐 아침에 코르티솔이 나오지 않는 상태입니다.",
        recommendation: {
            nutrient: "비타민 B 복합체 & 판토텐산",
            reason: "부신 기능을 회복시키는 판토텐산(B5)과 에너지를 태우는 비타민 B군이 필수입니다.",
            product_ids: ["p1"],
            category: "Liver & Energy"
        }
    },
    "만성 피로": {
        symptom: "간 기능 저하",
        analysis: "해독을 담당하는 간이 지쳐 독소가 쌓이고 피로가 풀리지 않습니다.",
        recommendation: {
            nutrient: "밀크씨슬 (실리마린)",
            reason: "손상된 간 세포를 재생하고 해독 능력을 높여 피로를 근본적으로 개선합니다.",
            product_ids: ["p1"],
            category: "Liver & Energy"
        }
    },
    "식곤증": {
        symptom: "혈당 스파이크",
        analysis: "식사 후 혈당이 급격히 올랐다 떨어지면서 졸음이 쏟아지는 현상입니다.",
        recommendation: {
            nutrient: "바나바잎 & 크롬",
            reason: "인슐린 민감도를 높여 식후 혈당이 완만하게 오르도록 돕습니다.",
            product_ids: ["p1"],
            category: "Blood Sugar"
        }
    },
    "무기력": {
        symptom: "에너지 고갈 (Burnout)",
        analysis: "신체적, 정신적 에너지가 모두 소진되어 의욕이 없는 번아웃 상태입니다.",
        recommendation: {
            nutrient: "아르기닌 & 홍삼",
            reason: "혈류량을 늘려 활력을 주는 아르기닌과 원기를 회복하는 홍삼이 에너지를 채워줍니다.",
            product_ids: ["p1"],
            category: "Mens Vitality"
        }
    },
    "불면증": {
        symptom: "입면 장애",
        analysis: "몸은 피곤한데 뇌가 각성되어 잠들지 못하는 과각성 상태입니다.",
        recommendation: {
            nutrient: "멜라토닌(직구) or 타트체리 & 마그네슘",
            reason: "수면 유도 호르몬 재료인 타트체리와 신경을 끄는 마그네슘이 입면을 돕습니다.",
            product_ids: ["p4"],
            category: "Sleep & Stress"
        }
    },
    "자주 깸": {
        symptom: "수면 유지 장애",
        analysis: "깊은 잠(심부 수면)에 들지 못하고 얕은 잠만 자서 작은 소리에도 깨는 상태입니다.",
        recommendation: {
            nutrient: "락티움 & 테아닌",
            reason: "스트레스 긴장 완화에 도움을 주는 락티움이 수면의 질을 높여줍니다.",
            product_ids: ["p4"],
            category: "Sleep & Stress"
        }
    },
    "꿈을 많이 꿈": {
        symptom: "렘수면 과다",
        analysis: "뇌가 밤새 활동하느라 푹 쉬지 못하는 상태로, 정신적 피로가 큽니다.",
        recommendation: {
            nutrient: "비타민 B6 & 트립토판",
            reason: "행복 호르몬 세로토닌과 수면 호르몬 생성을 돕는 영양소가 필요합니다.",
            product_ids: ["p4"],
            category: "Sleep & Stress"
        }
    },
    "불안/초조": {
        symptom: "자율신경 실조증",
        analysis: "교감 신경이 항진되어 항상 가슴이 두근거리고 불안한 상태입니다.",
        recommendation: {
            nutrient: "L-테아닌 & GABA",
            reason: "뇌의 흥분을 가라앉히는 억제성 신경전달물질 GABA와 테아닌이 안정을 줍니다.",
            product_ids: ["p4"],
            category: "Sleep & Stress"
        }
    },
    "우울감": {
        symptom: "계절성/호르몬성 우울",
        analysis: "햇빛 부족으로 인한 비타민 D 결핍이나 호르몬 불균형이 원인일 수 있습니다.",
        recommendation: {
            nutrient: "비타민 D & 성요한풀(세인트존스워트)",
            reason: "행복 호르몬 합성을 돕는 비타민 D와 기분을 좋게 하는 허브가 도움을 줍니다.",
            product_ids: ["p1"],
            category: "Womens Health"
        }
    },
    "집중력 저하": {
        symptom: "ADHD 성향 / 산만함",
        analysis: "전두엽 기능이 저하되어 한 가지 일에 몰입하기 어려운 상태입니다.",
        recommendation: {
            nutrient: "오메가3 & 포스파티딜세린",
            reason: "뇌 세포간의 신호 전달을 돕는 인지질 성분이 집중력을 높여줍니다.",
            product_ids: ["p2"],
            category: "Brain & Memory"
        }
    },
    "기억력 감퇴": {
        symptom: "인지 기능 저하",
        analysis: "뇌 세포의 산화적 손상으로 인해 깜빡깜빡하는 증상이 잦아졌습니다.",
        recommendation: {
            nutrient: "은행잎추출물 & 홍삼",
            reason: "뇌 혈류를 개선하여 산소 공급을 늘리고 기억력을 개선하는 식약처 인정 원료입니다.",
            product_ids: ["p1"],
            category: "Brain & Memory"
        }
    },

    // Fallback
    "default": {
        symptom: "전반적인 건강 고민",
        analysis: "특정 부위보다는 전반적인 신체 밸런스가 무너져 나타나는 신호일 수 있습니다. 면역력 저하와 기초 영양 부족이 원인이 되는 경우가 많습니다.",
        recommendation: {
            nutrient: "기초 비타민 & 미네랄",
            reason: "불규칙한 식사로 부족해지기 쉬운 필수 영양소를 채워 신체 기능을 정상화하는 것이 우선입니다.",
            product_ids: ["p1"],
            category: "Liver & Energy"
        }
    }
};
