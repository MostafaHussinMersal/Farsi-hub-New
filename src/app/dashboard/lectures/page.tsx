'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useEffect, useState } from "react";
import { getLectures } from "@/app/admin/dashboard/actions";
import { Lecture } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function LecturesPage() {
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [loading, setLoading] = useState(true);
  
  // For now, we'll assume the student is in "الصف الأول".
  // Later, this will come from user settings.
  const userYear = "الصف الأول"; 

  useEffect(() => {
    const fetchLectures = async () => {
      setLoading(true);
      const allLectures = await getLectures();
      // Filter lectures by the student's year
      const filteredLectures = allLectures.filter(l => l.year === userYear);
      setLectures(filteredLectures);
      setLoading(false);
    };
    fetchLectures();
  }, [userYear]);

  const semesters = [...new Set(lectures.map(l => l.semester))];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">المحاضرات الدراسية</h1>
        <p className="text-muted-foreground">تصفح محاضراتك حسب الفصل الدراسي.</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : semesters.length === 0 ? (
        <Card className="text-center p-8">
          <CardContent>
            <h3 className="text-xl font-semibold">لا توجد محاضرات متاحة</h3>
            <p className="text-muted-foreground mt-2">
              لا توجد محاضرات مضافة للسنة الدراسية الخاصة بك حاليًا. يرجى مراجعة المسؤول.
            </p>
          </CardContent>
        </Card>
      ) : (
        semesters.map(semester => (
          <div key={semester}>
            <h2 className="text-2xl font-bold font-headline mb-4">{semester}</h2>
            <Accordion type="multiple" className="w-full space-y-4">
              {lectures.filter(l => l.semester === semester).map(lecture => (
                <AccordionItem value={lecture.id} key={lecture.id}>
                  <AccordionTrigger className="bg-card p-4 rounded-md font-bold text-lg hover:no-underline">
                    <div className="flex flex-col items-start text-right">
                      <span>{lecture.title}</span>
                      <span className="text-sm font-normal text-muted-foreground">{lecture.description}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-4">
                    <div className="p-4 bg-card border rounded-md">
                       <p className="mb-4">تم إعداد هذه المحاضرة لمساعدتك على فهم النقاط الأساسية. بعد مراجعة ملف PDF، يمكنك اختبار معلوماتك من خلال الاختبار المرفق.</p>
                       <Button asChild className="w-full">
                          <Link href={`/dashboard/lectures/${lecture.id}`}>
                            اذهب إلى المحاضرة <ArrowLeft className="mr-2 h-4 w-4" />
                          </Link>
                        </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))
      )}
    </div>
  );
}
