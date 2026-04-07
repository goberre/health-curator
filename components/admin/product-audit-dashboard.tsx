"use client";

import { useState, useCallback, useRef } from 'react';
import { useAppStore } from "@/lib/store";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, CheckCircle, XCircle, ShieldCheck, Play, Pause, Square } from "lucide-react";

interface AuditResult {
    id: string;
    productName: string;
    rowIndex: number; // 0-based index in Sheet (approximate)
    status: 'ok' | 'image_error' | 'link_dead' | 'blocked' | 'check_failed';
    code?: number;
    message?: string;
}

export function ProductAuditDashboard() {
    const { products } = useAppStore();
    const [isScanning, setIsScanning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [currentProduct, setCurrentProduct] = useState<string>("");
    const [logs, setLogs] = useState<string[]>([]);
    const [results, setResults] = useState<AuditResult[]>([]);
    const abortControllerRef = useRef<AbortController | null>(null);

    // Filter only issues
    const issues = results.filter(r => r.status !== 'ok');

    const addLog = (msg: string) => {
        setLogs(prev => [msg, ...prev].slice(0, 50));
    };

    const stopScan = () => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        setIsScanning(false);
        addLog("🛑 작업 중단됨");
    };

    const runScan = async () => {
        if (isScanning) return;
        setIsScanning(true);
        setResults([]);
        setLogs([]);
        setProgress(0);

        const controller = new AbortController();
        abortControllerRef.current = controller;

        addLog("🛡️ 안전 검사 모드 시작 (3초 간격)");

        let processed = 0;
        let blockedCount = 0;

        for (let i = 0; i < products.length; i++) {
            if (controller.signal.aborted) break;

            const product = products[i];
            setCurrentProduct(product.name);

            // Calculate Sheet Row Index: Header is Row 0, Data starts at Row 1.
            // If product ID has 'p_gs_INDEX_DATE', we can extract the original index.
            // Format: `p_gs_${index}_${Date.now()}`
            let rowIndex = -1;
            if (product.id.startsWith('p_gs_')) {
                const parts = product.id.split('_');
                if (parts[2]) rowIndex = parseInt(parts[2]) + 1; // +1 to convert to 0-based row index (Header is 0)
            }
            // If not from sheet (manually added), we might not be able to mark it accurately.
            // For now, assume products are in order or rely on ID.

            // 1. Image Check (Client-side)
            const imgCheckPromise = new Promise<boolean>((resolve) => {
                const img = new Image();
                img.src = product.image;
                img.onload = () => resolve(true);
                img.onerror = () => resolve(false);
            });

            const isImageOk = await imgCheckPromise;
            if (!isImageOk) {
                setResults(prev => [...prev, {
                    id: product.id,
                    productName: product.name,
                    rowIndex,
                    status: 'image_error',
                    message: "이미지 로딩 실패"
                }]);
                addLog(`❌ [${product.name}] 이미지 오류`);
            }

            // 2. Link Check (Server-side)
            // Skip checking if no affiliate URL
            if (product.affiliateUrl) {
                try {
                    const res = await fetch('/api/admin/verify-product', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ url: product.affiliateUrl }),
                        signal: controller.signal
                    });

                    const data = await res.json();

                    if (data.status === 'blocked') {
                        blockedCount++;
                        addLog(`⚠️ [${product.name}] 접근 차단됨 (${data.code}) - 패스`);
                        // Do not stop for blocks, just log them.
                        // We treat blocked as "Unknown" or "Warning" but not a reason to halt the entire process.
                    } else if (data.status === 'dead') {
                        setResults(prev => [...prev, {
                            id: product.id,
                            productName: product.name,
                            rowIndex,
                            status: 'link_dead',
                            code: data.code,
                            message: `링크 접속 불가 (${data.code})`
                        }]);
                        addLog(`❌ [${product.name}] 링크 사망 (${data.code})`);
                    } else {
                        // Alive
                        if (isImageOk) addLog(`✅ [${product.name}] 정상`);
                        blockedCount = 0; // Reset consecutive blocked count
                    }

                } catch (e: any) {
                    if (e.name === 'AbortError') break;
                    addLog(`❌ [${product.name}] 검사 중 에러`);
                }
            } else {
                addLog(`ℹ️ [${product.name}] 링크 없음 (패스)`);
            }

            // Progress Update
            processed++;
            setProgress(Math.round((processed / products.length) * 100));

            // SAFETY DELAY: 3 Seconds
            if (i < products.length - 1) {
                await new Promise(r => setTimeout(r, 3000));
            }
        }

        setIsScanning(false);
        addLog("🏁 검사 완료!");
    };

    const handleMarkSheet = async () => {
        if (!confirm(`발견된 ${issues.length}개의 문제 상품을 구글 시트에 빨간색으로 표시하시겠습니까?`)) return;

        // Filter valid row indices
        // Note: Google Sheets API expects 0-based row index. 
        // Our 'rowIndex' derived from ID is relative to the data array (0 = Row 2 in sheet).
        // Header Row is index 0. Data starts index 1.
        // Wait, in sync API: 
        // const products = rows.slice(1).map((row, index) => { id: `p_gs_${index}_...` })
        // So `index` 0 corresponds to `rows[1]` which is the 2nd row (index 1) in the sheet.
        // So the actual row index for batchUpdate is `index + 1`.

        const validIndices = issues
            .filter(i => i.rowIndex >= 0)
            .map(i => i.rowIndex);

        if (validIndices.length === 0) {
            alert("동기화된 제품이 아니거나 인덱스를 찾을 수 없어 시트에 표시할 수 없습니다.");
            return;
        }

        try {
            const res = await fetch('/api/admin/products/mark-issues', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ rowIndices: validIndices })
            });
            const data = await res.json();

            if (data.success) {
                alert("표시 완료! 구글 시트를 확인하세요.");
            } else {
                alert("실패: " + data.message);
            }
        } catch (e) {
            alert("요청 중 에러 발생");
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5 text-green-600" />
                        제품 검수 작업
                    </h3>
                    <p className="text-sm text-slate-500">이미지 로딩 & 링크 생존 여부를 안전하게 검사합니다.</p>
                </div>
                <div className="flex gap-2">
                    {!isScanning ? (
                        <Button onClick={runScan} className="bg-blue-600 hover:bg-blue-700">
                            <Play className="mr-2 h-4 w-4" /> 검사 시작
                        </Button>
                    ) : (
                        <Button onClick={stopScan} variant="destructive">
                            <Square className="mr-2 h-4 w-4 fill-current" /> 중단
                        </Button>
                    )}
                </div>
            </div>

            {/* Progress */}
            {isScanning && (
                <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium text-slate-600">
                        <span>진행률 ({progress}%)</span>
                        <span>현재: {currentProduct}</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <p className="text-xs text-amber-600 animate-pulse">
                        * 안전을 위해 3초 간격으로 천천히 검사 중입니다...
                    </p>
                </div>
            )}

            {/* Issues Found */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Issue List */}
                <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                    <div className="flex justify-between items-center mb-3">
                        <h4 className="font-bold text-red-800 flex items-center">
                            <AlertTriangle className="mr-2 h-4 w-4" />
                            발견된 문제 ({issues.length})
                        </h4>
                        {issues.length > 0 && (
                            <Button size="sm" variant="outline" className="border-red-200 bg-white hover:bg-red-100 text-red-700" onClick={handleMarkSheet}>
                                시트에 빨간색 표시
                            </Button>
                        )}
                    </div>

                    <div className="h-48 overflow-y-auto space-y-2 pr-2">
                        {issues.length === 0 ? (
                            <div className="text-sm text-slate-400 text-center py-10">
                                발견된 문제가 없습니다.
                            </div>
                        ) : (
                            issues.map((issue, idx) => (
                                <div key={idx} className="bg-white p-3 rounded-lg border border-red-100 text-sm shadow-sm">
                                    <div className="font-bold text-slate-700 truncate">{issue.productName}</div>
                                    <div className="flex justify-between mt-1">
                                        <span className="text-red-500 font-medium text-xs">
                                            {issue.status === 'image_error' ? '이미지 깨짐' : '링크 접속 불가'}
                                        </span>
                                        {issue.rowIndex >= 0 && <span className="text-xs text-slate-400">행 #{issue.rowIndex + 1}</span>}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Live Logs */}
                <div className="bg-slate-900 p-4 rounded-xl text-slate-300 font-mono text-xs overflow-hidden flex flex-col">
                    <h4 className="font-bold text-white mb-3">실시간 로그</h4>
                    <div className="flex-1 overflow-y-auto space-y-1 relative h-48">
                        {logs.map((log, i) => (
                            <div key={i} className="truncate">{log}</div>
                        ))}
                        {logs.length === 0 && <span className="opacity-50">대기 중...</span>}
                    </div>
                </div>
            </div>
        </div>
    );
}
