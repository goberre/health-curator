"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea"; 
import { Plus, Trash2, Edit2, Save, Download, FileSpreadsheet } from "lucide-react";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { Product, TargetCategory } from "@/types";
import { CATEGORY_LABELS, PRODUCT_CATEGORIES } from "@/lib/constants";
import { ProductAuditDashboard } from "./product-audit-dashboard";

export function ProductManager() {
    const { products, addProduct, addProducts, updateProduct, deleteProduct, resetProducts } = useAppStore();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const EXCEL_HEADERS = {
        name: "상품명",
        rating: "평점(5점만점)",
        reviewCount: "리뷰수",
        price: "가격",
        image: "이미지주소",
        tags: "태그",
        affiliateUrl: "구매링크",
        targetCategory: "카테고리(선택)",
        priority: "우선순위(1=최상위)"
    };

    // Excel Logic
    const handleDownloadTemplate = async () => {
        const workbook = new ExcelJS.Workbook();

        // 1. Template Sheet
        const worksheet = workbook.addWorksheet("Template");

        // Headers
        worksheet.columns = [
            { header: EXCEL_HEADERS.name, key: 'name', width: 20 },
            { header: EXCEL_HEADERS.rating, key: 'rating', width: 15 },
            { header: EXCEL_HEADERS.reviewCount, key: 'reviewCount', width: 15 },
            { header: EXCEL_HEADERS.price, key: 'price', width: 15 },
            { header: EXCEL_HEADERS.image, key: 'image', width: 30 },
            { header: EXCEL_HEADERS.tags, key: 'tags', width: 20 },
            { header: EXCEL_HEADERS.affiliateUrl, key: 'affiliateUrl', width: 30 },
            { header: EXCEL_HEADERS.targetCategory, key: 'targetCategory', width: 20 },
            { header: EXCEL_HEADERS.priority, key: 'priority', width: 15 },
        ];

        // Example Row
        worksheet.addRow({
            name: "예시 상품명",
            rating: 4.5,
            reviewCount: 1200,
            price: 10000,
            image: "/images/placeholder.png",
            tags: "태그1, 태그2",
            affiliateUrl: "https://...",
            targetCategory: "Eye Health",
            priority: 1
        });

        // 2. Categories Sheet (Reference)
        const catSheet = workbook.addWorksheet("카테고리_목록");
        catSheet.columns = [
            { header: "카테고리_키 (복사해서_사용)", key: 'key', width: 25 },
            { header: "설명", key: 'label', width: 25 },
        ];

        PRODUCT_CATEGORIES.forEach(cat => {
            catSheet.addRow({ key: cat, label: CATEGORY_LABELS[cat] });
        });

        // 3. Data Validation (Dropdown) for Column G (Target Category)
        // Iterate rows 2 to 1000 to apply validation
        for (let i = 2; i <= 1000; i++) {
            worksheet.getCell(`G${i}`).dataValidation = {
                type: 'list',
                allowBlank: true,
                // Reference the second sheet column A
                formulae: [`=카테고리_목록!$A$2:$A$${PRODUCT_CATEGORIES.length + 1}`]
            };
        }

        // Save
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
        saveAs(blob, "상품등록_양식_v2.xlsx");
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (evt) => {
            try {
                const buffer = evt.target?.result as ArrayBuffer;
                const workbook = new ExcelJS.Workbook();
                await workbook.xlsx.load(buffer);

                const worksheet = workbook.getWorksheet("Template") || workbook.worksheets[0];
                const products: Product[] = [];

                worksheet.eachRow((row, rowNumber) => {
                    if (rowNumber === 1) return; // Skip Header

                    // ExcelJS row.values is 1-based array or object. 
                    // To be safe, we access by cell index or key if parsed.
                    // But accessing by column index is safer if keys are not guaranteed.
                    // Column Index: 1=Name, 2=Description, 3=Price, 4=Image, 5=Tags, 6=Affiliate, 7=Category

                    // ExcelJS row.values is 1-based array or object. 
                    // To be safe, we access by cell index or key if parsed.
                    // But accessing by column index is safer if keys are not guaranteed.

                    const name = row.getCell(1).value?.toString();
                    if (!name) return; // Skip empty rows

                    products.push({
                        id: `p_${Date.now()}_${rowNumber}`,
                        name: name || "Unknown",
                        description: "", // Description Removed
                        rating: Number(row.getCell(2).value) || 0,
                        reviewCount: Number(row.getCell(3).value) || 0,
                        price: Number(row.getCell(4).value) || 0,
                        image: row.getCell(5).value?.toString() || "/images/placeholder.png",
                        tags: row.getCell(6).value ? String(row.getCell(6).value).replace(/#/g, '').split(/[, ]+/).map(t => t.trim()).filter(Boolean) : [],
                        affiliateUrl: row.getCell(7).value?.toString() || "",
                        targetCategory: row.getCell(8).value as TargetCategory || undefined,
                        priority: Number(row.getCell(9).value) || 999
                    });
                });

                const validProducts = products.filter(p => p.name !== "Unknown" && p.targetCategory);

                if (validProducts.length === 0) {
                    alert("유효한 상품이 없습니다. 템플릿 양식을 확인해주세요. (카테고리 필수)");
                    return;
                }

                addProducts(validProducts);
                alert(`${validProducts.length}개 상품이 성공적으로 등록되었습니다.`);
                e.target.value = '';

            } catch (error) {
                console.error("Excel Error:", error);
                alert("파일 처리 중 오류가 발생했습니다.");
            }
        };
        reader.readAsArrayBuffer(file);
    };

    // Form State
    const [formData, setFormData] = useState<Partial<Product>>({});

    const handleEdit = (product: Product) => {
        setEditingId(product.id);
        setFormData(product);
        setIsAdding(false);
    };

    const handleDelete = (id: string) => {
        if (confirm("정말 삭제하시겠습니까?")) {
            deleteProduct(id);
        }
    };

    const handleSave = () => {
        if (isAdding) {
            const newProduct: Product = {
                id: `p_${Date.now()}`,
                name: formData.name || "새 상품",
                description: "",
                price: Number(formData.price) || 0,
                image: formData.image || "/images/placeholder.png",
                rating: Number(formData.rating) || 5.0,
                reviewCount: Number(formData.reviewCount) || 0,
                tags: typeof formData.tags === 'string' ? (formData.tags as string).split(',').map((t: string) => t.trim()) : [],
                affiliateUrl: formData.affiliateUrl || "",
                targetCategory: formData.targetCategory,
                priority: Number(formData.priority) || 999,
            };
            addProduct(newProduct);
        } else if (editingId) {
            // Tag handling
            const tags = typeof formData.tags === 'string' ? (formData.tags as string).split(',').map((t: string) => t.trim()) : formData.tags;
            updateProduct(editingId, { ...formData, tags, targetCategory: formData.targetCategory, priority: Number(formData.priority) || 999 });
        }
        setEditingId(null);
        setIsAdding(false);
        setFormData({});
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">등록된 상품 ({products.length})</h2>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleDownloadTemplate} title="엑셀 양식 다운로드">
                        <Download className="mr-2 h-4 w-4" /> 양식
                    </Button>
                    <div className="relative">
                        <input
                            type="file"
                            accept=".xlsx, .xls"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            onChange={handleFileUpload}
                        />
                        <Button variant="outline" className="border-green-600 text-green-700 bg-green-50 hover:bg-green-100">
                            <FileSpreadsheet className="mr-2 h-4 w-4" /> 엑셀 등록
                        </Button>
                    </div>
                    <Button variant="outline" onClick={resetProducts}>초기화</Button>
                    <Button onClick={() => { setIsAdding(true); setEditingId(null); setFormData({}); }}>
                        <Plus className="mr-2 h-4 w-4" /> 상품 추가
                    </Button>
                </div>
            </div>

            {/* Google Sheets Sync Button */}
            <div className="flex justify-end mb-4">
                <Button
                    variant="outline"
                    className="border-green-600 text-green-700 bg-green-50 hover:bg-green-100 w-full md:w-auto"
                    onClick={async () => {
                        if (!confirm("구글 시트와 동기화하시겠습니까? 기존 상품 정보가 업데이트될 수 있습니다.")) return;

                        try {
                            const res = await fetch('/api/admin/products/sync-google-sheet');
                            const data = await res.json();

                            if (!data.success) {
                                alert("동기화 실패: " + data.message);
                                return;
                            }

                            if (data.products.length === 0) {
                                alert("동기화할 상품이 없습니다.");
                                return;
                            }

                            // Upsert Logic
                            let newCount = 0;
                            let updateCount = 0;

                            // We need access to current store's products and actions
                            // Since we are inside the component, we can use 'products', 'addProducts', 'updateProduct'

                            // Batch processing might be better but let's iterate for stats
                            const productsToInsert: Product[] = [];

                            data.products.forEach((p: any) => {
                                // Update Logic: Allow same name if category is different
                                // We check if there is an existing product with SAME NAME and SAME CATEGORY
                                const existing = products.find(ep => ep.name === p.name && ep.targetCategory === p.targetCategory);

                                if (existing) {
                                    updateProduct(existing.id, {
                                        ...p,
                                        id: existing.id // Keep existing ID
                                    });
                                    updateCount++;
                                } else {
                                    productsToInsert.push({
                                        ...p,
                                        id: `p_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` // Generate new ID
                                    } as Product);
                                    newCount++;
                                }
                            });

                            if (productsToInsert.length > 0) {
                                addProducts(productsToInsert);
                            }

                            alert(`동기화 완료!\n- ${updateCount}개 업데이트됨\n- ${newCount}개 신규 등록됨`);

                        } catch (e) {
                            console.error(e);
                            alert("동기화 중 에러가 발생했습니다.");
                        }
                    }}
                >
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                    [구글 시트 동기화]
                </Button>
            </div>

            {/* Product Verification Dashboard */}
            <ProductAuditDashboard />

            {/* Editor Form */}
            {(isAdding || editingId) && (
                <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm space-y-4">
                    <h3 className="font-bold text-lg">{isAdding ? "새 상품 추가" : "상품 수정"}</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">상품명</label>
                            <Input value={formData.name || ""} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">가격</label>
                            <Input type="number" value={formData.price || ""} onChange={e => setFormData({ ...formData, price: Number(e.target.value) })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">우선순위 (낮은 숫자 = 상위 노출)</label>
                            <Input type="number" placeholder="예: 1" value={formData.priority || ""} onChange={e => setFormData({ ...formData, priority: Number(e.target.value) })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">평점 (예: 4.8)</label>
                            <Input type="number" step="0.1" max="5" value={formData.rating || ""} onChange={e => setFormData({ ...formData, rating: Number(e.target.value) })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">리뷰 수</label>
                            <Input type="number" value={formData.reviewCount || ""} onChange={e => setFormData({ ...formData, reviewCount: Number(e.target.value) })} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">태그 (쉼표로 구분)</label>
                            <Input value={Array.isArray(formData.tags) ? formData.tags.join(", ") : formData.tags || ""}
                                onChange={e => setFormData({ ...formData, tags: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-blue-600 font-bold">★ 추천 대상 (필수)</label>
                            <select
                                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={formData.targetCategory || ""}
                                onChange={e => setFormData({ ...formData, targetCategory: e.target.value as TargetCategory })}
                            >
                                <option value="" disabled>카테고리를 선택하세요</option>
                                {PRODUCT_CATEGORIES.map(cat => (
                                    <option key={cat} value={cat}>{CATEGORY_LABELS[cat] || cat}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">제휴 링크 (Coupang)</label>
                            <Input value={formData.affiliateUrl || ""} onChange={e => setFormData({ ...formData, affiliateUrl: e.target.value })} placeholder="https://..." />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">이미지 URL</label>
                            <Input value={formData.image || ""} onChange={e => setFormData({ ...formData, image: e.target.value })} />
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="ghost" onClick={() => { setIsAdding(false); setEditingId(null); }}>취소</Button>
                        <Button onClick={handleSave} disabled={!formData.targetCategory} className={!formData.targetCategory ? "opacity-50 cursor-not-allowed" : ""}>
                            <Save className="mr-2 h-4 w-4" /> 저장
                        </Button>
                    </div>
                </div>
            )}

            {/* Product List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map(product => (
                    <div key={product.id} className="bg-white p-4 rounded-xl border border-slate-200 flex gap-4 items-start hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-slate-50 rounded-lg flex items-center justify-center shrink-0">
                            <img src={product.image} alt={product.name} className="w-full h-full object-contain" onError={(e) => e.currentTarget.src = 'https://via.placeholder.com/64'} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-slate-900 truncate">{product.name}</h4>
                            <div className="flex items-center gap-1 text-sm text-slate-500">
                                <span className="text-yellow-500 font-bold">★ {product.rating}</span>
                                <span>({product.reviewCount?.toLocaleString()} Reviews)</span>
                            </div>
                            <div className="mt-2 flex items-center gap-2 text-xs">
                                <span className="font-bold text-primary">{product.price.toLocaleString()}원</span>
                                {product.targetCategory && (
                                    <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold">
                                        {CATEGORY_LABELS[product.targetCategory] || product.targetCategory}
                                    </span>
                                )}
                                {product.priority && product.priority < 999 && (
                                    <span className="bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-bold">
                                        P{product.priority}
                                    </span>
                                )}
                                {product.tags.map(t => <span key={t} className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">#{t}</span>)}
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-primary" onClick={() => handleEdit(product)}>
                                <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-500" onClick={() => handleDelete(product.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
