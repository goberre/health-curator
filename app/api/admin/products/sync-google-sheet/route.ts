import { NextResponse } from 'next/server';
import { getGoogleSheetData } from '@/lib/google-sheets';
import { Product, TargetCategory } from '@/types';
import { CATEGORY_LABELS } from '@/lib/constants';

export async function GET() {
    try {
        const rows = await getGoogleSheetData();

        if (!rows || rows.length < 2) {
            return NextResponse.json({
                success: false,
                message: "시트가 비어있거나 헤더만 존재합니다.",
                products: []
            });
        }

        // Header Mapping (Korean headers -> Object keys)
        // Assume Row 0 is Header
        const headers = rows[0];

        // Define standard header map based on our Excel Template
        const HEADER_MAP: Record<string, keyof Product> = {
            "상품명": "name",
            "평점": "rating", // Was description
            "리뷰수": "reviewCount",
            "리뷰 및 평점": "rating", // Combined Column Support
            "가격": "price",
            "이미지주소": "image",
            "태그": "tags",
            "구매링크": "affiliateUrl",
            "카테고리(선택)": "targetCategory",
            "우선순위": "priority",
            "배송": "deliveryType"
        };

        // Find indices
        const indices: Record<string, number> = {};
        headers.forEach((h, i) => {
            if (HEADER_MAP[h]) {
                indices[HEADER_MAP[h]] = i;
            }
        });

        if (indices['name'] === undefined) {
            return NextResponse.json({
                success: false,
                message: "'상품명' 헤더를 찾을 수 없습니다. 양식을 확인해주세요."
            }, { status: 400 });
        }

        const products: Partial<Product>[] = rows.slice(1).map((row, index) => {
            // Helper to get value safely
            const getVal = (key: keyof Product) => {
                const idx = indices[key];
                return idx !== undefined ? row[idx] : undefined;
            };

            const name = getVal('name');
            if (!name) return null; // Skip invalid rows

            const categoryRaw = getVal('targetCategory') as string;

            // Allow matching by Label "눈 건강/루테인" -> "Eye Health" if needed?
            // But we requested "Copy Category Key" in the template. 
            // In case user pastes 'Eye Health' it works.
            // If they modify to Korean, we might want to reverse map constants.
            let targetCategory = categoryRaw as TargetCategory | undefined;

            // Try to strict match
            // If not valid, maybe try to find key by label?
            if (targetCategory && !CATEGORY_LABELS[targetCategory]) {
                // Try reverse lookup
                const entry = Object.entries(CATEGORY_LABELS).find(([_, label]) => label === categoryRaw);
                if (entry) targetCategory = entry[0] as TargetCategory;
            }

            // Parsing Rating & Review Count (Support Combined "4.5,5000")
            let rating = 0;
            let reviewCount = 0;

            const ratingRaw = getVal('rating');
            const reviewCountRaw = getVal('reviewCount');

            if (ratingRaw && String(ratingRaw).includes(',')) {
                // Combined Format: "4.5,5000"
                const parts = String(ratingRaw).split(',');
                rating = Number(parts[0].trim()) || 0;
                reviewCount = Number(parts[1].trim()) || 0;
            } else {
                // Separate Format
                rating = Number(ratingRaw) || 0;
                reviewCount = Number(reviewCountRaw) || 0;
            }

            return {
                id: `p_gs_${index}_${Date.now()}`, // Temporary ID, Client will decide to merge
                name: String(name),
                description: "", // Description is removed/deprecated
                price: Number(getVal('price')?.toString().replace(/,/g, '')) || 0,
                image: String(getVal('image') || "/images/placeholder.png"),
                tags: getVal('tags') ? String(getVal('tags')).replace(/#/g, '').split(/[, ]+/).map(t => t.trim()).filter(Boolean) : [],
                affiliateUrl: String(getVal('affiliateUrl') || ""),
                targetCategory,
                priority: Number(getVal('priority')) || 999, // Default to 999 if empty or invalid
                deliveryType: (function (val) {
                    if (val === '로켓배송') return 'rocket';
                    if (val === '로켓직구') return 'rocket_global';
                    return undefined;
                })(getVal('deliveryType')),
                rating,
                reviewCount
            };
        }).filter(Boolean) as Partial<Product>[];

        return NextResponse.json({
            success: true,
            count: products.length,
            products
        });

    } catch (error: any) {
        console.error("Sync Error:", error);
        return NextResponse.json({
            success: false,
            message: "동기화 실패: " + (error.message || "알 수 없는 오류")
        }, { status: 500 });
    }
}
