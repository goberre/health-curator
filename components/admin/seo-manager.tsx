"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Loader2, Save, RefreshCw, Upload, Image as ImageIcon } from "lucide-react";
import { SeoSettings, DEFAULT_SEO } from "@/lib/seo-config";
import { PutBlobResult } from '@vercel/blob';

export function SeoManager() {
    const [settings, setSettings] = useState<SeoSettings>(DEFAULT_SEO);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState<string | null>(null); // 'og' or 'favicon' or null

    const ogInputRef = useRef<HTMLInputElement>(null);
    const faviconInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setIsLoading(true);
        try {
            // Fetch from local API route (works in production via relative path)
            const res = await fetch('/api/seo');
            if (res.ok) {
                const data = await res.json();
                setSettings(data);
            }
        } catch (error) {
            console.error("Failed to load settings", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const res = await fetch('/api/seo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings)
            });

            const result = await res.json();

            if (res.ok && result.success) {
                alert("마케팅 설정이 저장되었습니다.");
            } else {
                alert("저장 실패: " + (result.error || "Unknown Error"));
            }
        } catch (error) {
            console.error(error);
            alert("저장 중 오류가 발생했습니다.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleChange = (key: keyof SeoSettings, value: string) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const handleUpload = async (file: File, type: 'ogImage' | 'faviconUrl') => {
        if (!file) return;
        setIsUploading(type);

        try {
            const response = await fetch(`/api/upload?filename=${file.name}`, {
                method: 'POST',
                body: file,
            });

            if (!response.ok) throw new Error('Upload failed');

            const newBlob = (await response.json()) as PutBlobResult;
            handleChange(type, newBlob.url);
            alert("이미지 업로드 성공!");
        } catch (error) {
            console.error(error);
            alert("이미지 업로드에 실패했습니다. (Vercel Blob 설정 확인 필요)");
        } finally {
            setIsUploading(null);
        }
    };

    if (isLoading) {
        return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">마케팅 & SEO 통합 관리 (JSON Blob)</h2>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={loadSettings} disabled={isSaving}>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        새로고침
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                        저장하기
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 1. Basic Meta */}
                <Card>
                    <CardHeader>
                        <CardTitle>기본 검색 정보 (Basic)</CardTitle>
                        <CardDescription>검색 결과에 노출되는 가장 중요한 정보입니다.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>사이트 제목 (Title)</Label>
                            <Input
                                value={settings.siteTitle}
                                onChange={(e) => handleChange('siteTitle', e.target.value)}
                                placeholder="예: 헬스 큐레이터"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>사이트 설명 (Description)</Label>
                            <Textarea
                                value={settings.siteDescription}
                                onChange={(e) => handleChange('siteDescription', e.target.value)}
                                placeholder="검색 결과에 표시될 설명문구"
                                rows={3}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>키워드 (Keywords)</Label>
                            <Input
                                value={settings.keywords}
                                onChange={(e) => handleChange('keywords', e.target.value)}
                                placeholder="콤마(,)로 구분하여 입력"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>대표 URL (Canonical)</Label>
                            <Input
                                value={settings.canonicalUrl}
                                onChange={(e) => handleChange('canonicalUrl', e.target.value)}
                                placeholder="https://health-curator.kr"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* 2. Verification & Analytics */}
                <Card>
                    <CardHeader>
                        <CardTitle>인증 및 분석 (Analytics)</CardTitle>
                        <CardDescription>검색엔진 소유권 확인 및 GA4 설정을 관리합니다.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label className="flex items-center gap-2">
                                <span className="text-[#4285F4] font-bold">G</span> Google Analytics ID (GA4)
                            </Label>
                            <Input
                                value={settings.googleAnalyticsId}
                                onChange={(e) => handleChange('googleAnalyticsId', e.target.value)}
                                placeholder="G-XXXXXXXXXX"
                            />
                        </div>

                        <div className="border-t pt-4 space-y-4">
                            <div className="space-y-2">
                                <Label>네이버 소유권 확인 (Naver Verification)</Label>
                                <Input
                                    value={settings.naverVerification}
                                    onChange={(e) => handleChange('naverVerification', e.target.value)}
                                    placeholder="meta tag content 값"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>구글 소유권 확인 (Google Verification)</Label>
                                <Input
                                    value={settings.googleVerification}
                                    onChange={(e) => handleChange('googleVerification', e.target.value)}
                                    placeholder="meta tag content 값"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* 3. Assets (Images) */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>이미지 자산 (Assets)</CardTitle>
                        <CardDescription>SNS 공유 이미지(OG)와 파비콘을 설정합니다. (Vercel Blob)</CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-6">
                        {/* OG Image */}
                        <div className="space-y-3">
                            <Label>SNS 공유 썸네일 (OG Image)</Label>
                            <div className="flex gap-2">
                                <Input
                                    value={settings.ogImage}
                                    onChange={(e) => handleChange('ogImage', e.target.value)}
                                    placeholder="https://..."
                                    className="flex-1"
                                />
                                <input
                                    type="file"
                                    ref={ogInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0], 'ogImage')}
                                />
                                <Button variant="secondary" onClick={() => ogInputRef.current?.click()} disabled={isUploading === 'ogImage'}>
                                    {isUploading === 'ogImage' ? <Loader2 className="animate-spin" /> : <Upload className="w-4 h-4" />}
                                </Button>
                            </div>

                            {/* Preview */}
                            <div className="relative aspect-video bg-slate-100 rounded-lg border overflow-hidden flex items-center justify-center">
                                {settings.ogImage ? (
                                    <img src={settings.ogImage} alt="OG Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex flex-col items-center text-slate-400">
                                        <ImageIcon className="w-8 h-8 mb-2" />
                                        <span className="text-xs">이미지 없음</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Favicon */}
                        <div className="space-y-3">
                            <Label>파비콘 (Favicon)</Label>
                            <div className="flex gap-2">
                                <Input
                                    value={settings.faviconUrl}
                                    onChange={(e) => handleChange('faviconUrl', e.target.value)}
                                    placeholder="/favicon.ico"
                                    className="flex-1"
                                />
                                <input
                                    type="file"
                                    ref={faviconInputRef}
                                    className="hidden"
                                    accept="image/x-icon,image/png"
                                    onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0], 'faviconUrl')}
                                />
                                <Button variant="secondary" onClick={() => faviconInputRef.current?.click()} disabled={isUploading === 'faviconUrl'}>
                                    {isUploading === 'faviconUrl' ? <Loader2 className="animate-spin" /> : <Upload className="w-4 h-4" />}
                                </Button>
                            </div>

                            {/* Preview */}
                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border">
                                <div className="w-12 h-12 bg-white rounded-lg border flex items-center justify-center shadow-sm">
                                    {settings.faviconUrl ? (
                                        <img src={settings.faviconUrl} alt="Favicon" className="w-8 h-8 object-contain" />
                                    ) : (
                                        <div className="w-6 h-6 bg-slate-200 rounded-full" />
                                    )}
                                </div>
                                <div className="text-sm text-slate-500">
                                    <p>브라우저 탭에 표시되는 아이콘입니다.</p>
                                    <p className="text-xs mt-1 text-slate-400">권장: 32x32 (ICO/PNG)</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
