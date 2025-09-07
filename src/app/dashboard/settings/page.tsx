
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
    const { user, userData, loading: authLoading } = useAuth();
    const { toast } = useToast();
    const router = useRouter();
    const [selectedYear, setSelectedYear] = useState(userData?.year || '');
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        if (!user) {
            toast({ variant: 'destructive', title: 'خطأ', description: 'يجب عليك تسجيل الدخول أولاً.' });
            return;
        }
        if (!selectedYear) {
            toast({ variant: 'destructive', title: 'خطأ', description: 'يرجى اختيار السنة الدراسية.' });
            return;
        }

        setLoading(true);
        try {
            const userDocRef = doc(db, 'users', user.uid);
            await setDoc(userDocRef, { year: selectedYear }, { merge: true });
            toast({ title: 'نجاح', description: 'تم حفظ إعداداتك بنجاح!' });
            router.push('/dashboard');
        } catch (error) {
            console.error('Failed to save settings:', error);
            toast({ variant: 'destructive', title: 'خطأ', description: 'فشل حفظ الإعدادات. يرجى المحاولة مرة أخرى.' });
        } finally {
            setLoading(false);
        }
    };

    if (authLoading) {
        return <div className="text-center">جاري تحميل بيانات المستخدم...</div>
    }

    return (
        <div className="space-y-8 max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">الإعدادات</CardTitle>
                    <CardDescription>
                        {userData?.year ? 'قم بتحديث سنتك الدراسية هنا.' : 'مرحبًا بك! يرجى اختيار سنتك الدراسية للبدء.'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>السنة الدراسية</Label>
                        <Select onValueChange={setSelectedYear} defaultValue={selectedYear}>
                            <SelectTrigger>
                                <SelectValue placeholder="اختر سنتك الدراسية" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="الصف الأول">الصف الأول</SelectItem>
                                <SelectItem value="الصف الثاني">الصف الثاني</SelectItem>
                                <SelectItem value="الصف الثالث">الصف الثالث</SelectItem>
                                <SelectItem value="الصف الرابع">الصف الرابع</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Button onClick={handleSave} disabled={loading} className="w-full">
                        {loading ? <Loader2 className="ml-2 h-4 w-4 animate-spin" /> : 'حفظ التغييرات'}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
