"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Loader2, Save, RefreshCw } from "lucide-react";
import { SeoSettings, DEFAULT_SEO } from "@/lib/seo-config";
// We need a server action or API route to call updateSeoSettings securely, 
// but for simplicity in this client component we might need to use a server action if configured,
// or just call an API route. 
// However, since we are in "use client", we can't import `updateSeoSettings` directly if it uses node-only libs (not the case here as supabase-js is isomorphic).
// BUT strictly speaking, direct DB write from client is unsafe without RLS. 
// Assuming Admin is protected or we implement a Server Action bridge. 
// Let's implement a simple bridge here or assume an API route.
// For now, I will use a Server Action approach in a separate file if needed, OR just `lib/seo-service` if it's safe.
// Wait, `lib/seo-service` uses `supabase` client. If it's using ANON key with RLS, it's fine.
// But usually Admin writes need SERVICE_ROLE or proper auth. 
// I will implement a Server Action in this file's sibling or use direct import if next.js allows it (Server Actions).

// Actually, let's create a server action in `app/admin/seo/actions.ts` to be safe and clean.
// But for now, to keep it simple and assuming `lib/seo-service` works (if RLS allows or we have rights), I'll try to use it.
// Issue: `revalidateTag` is server-side only. `lib/seo-service` imports it. So `lib/seo-service` IS server-side.
// We cannot import `lib/seo-service` in "use client".

// Solution: Create a Server Action.

import { saveSeoSettings, fetchSeoSettings } from "./actions";


export default function SeoAdminPage() {
    const [settings, setSettings] = useState<SeoSettings>(DEFAULT_SEO);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setIsLoading(true);
        try {
            const data = await fetchSeoSettings();
            setSettings(data);
        } catch (error) {
            console.error("Failed to load settings", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const result = await saveSeoSettings(settings);
            if (result.success) {
                alert("SEO 설정이 저장되었습니다."); // Or toast
            } else {
                alert("저장 실패: " + result.error);
            }
        } catch (error) {
            alert("저장 중 오류가 발생했습니다.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleChange = (key: keyof SeoSettings, value: string) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    if (isLoading) {
        return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;
    }

    return (
        <div className="container max-w-2xl py-10 space-y-6">
            <h1 className="text-2xl font-bold">검색 엔진 최적화 (SEO) 관리</h1>

            <Card>
                <CardHeader>
                    <CardTitle>기본 메타 데이터</CardTitle>
                    <CardDescription>검색 결과에 표시될 기본 정보를 설정합니다.</CardDescription>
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
                        <Label>대표 키워드 (Keywords)</Label>
                        <Input
                            value={settings.keywords}
                            onChange={(e) => handleChange('keywords', e.target.value)}
                            placeholder="콤마(,)로 구분하여 입력"
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>소유권 인증 & 소셜</CardTitle>
                    <CardDescription>검색엔진 로봇 접근 및 SNS 공유 설정입니다.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>네이버 인증키 (Naver Verification)</Label>
                        <Input
                            value={settings.naverVerification}
                            onChange={(e) => handleChange('naverVerification', e.target.value)}
                            placeholder="meta tag의 content 값만 입력"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>구글 인증키 (Google Verification)</Label>
                        <Input
                            value={settings.googleVerification}
                            onChange={(e) => handleChange('googleVerification', e.target.value)}
                            placeholder="meta tag의 content 값만 입력"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>OG 이미지 URL</Label>
                        <Input
                            value={settings.ogImage}
                            onChange={(e) => handleChange('ogImage', e.target.value)}
                            placeholder="https://..."
                        />
                        {settings.ogImage && (
                            <div className="mt-2 text-xs text-muted-foreground">
                                미리보기: <img src={settings.ogImage} alt="Preview" className="h-20 object-cover rounded border mt-1" />
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            <div className="flex gap-3 justify-end">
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
    );
}
