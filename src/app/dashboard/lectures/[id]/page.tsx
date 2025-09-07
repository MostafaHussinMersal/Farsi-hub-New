'use client';

import { notFound, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { NotebookPen, ArrowRight, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Lecture } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";


export default function LectureDetailPage({ params }: { params: { id: string } }) {
  const [lecture, setLecture] = useState<Lecture | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchLecture = async () => {
      try {
        const docRef = doc(db, "lectures", params.id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setLecture({ id: docSnap.id, ...docSnap.data() } as Lecture);
        } else {
          notFound();
        }
      } catch (error) {
        console.error("Error fetching lecture:", error);
        notFound();
      } finally {
        setLoading(false);
      }
    };
    fetchLecture();
  }, [params.id]);


  if (loading) {
    return (
        <div className="space-y-6">
            <Skeleton className="h-10 w-48" />
            <div>
                <Skeleton className="h-8 w-3/4 mb-2" />
                <Skeleton className="h-5 w-1/2" />
            </div>
             <Card>
                <CardContent className="p-4">
                    <Skeleton className="aspect-[4/5] w-full" />
                </CardContent>
            </Card>
             <div className="flex justify-between">
                <Skeleton className="h-12 w-48" />
                <Skeleton className="h-12 w-48" />
            </div>
        </div>
    )
  }

  if (!lecture) {
    return notFound();
  }

  return (
    <div className="space-y-6">
       <Button variant="outline" asChild onClick={() => router.back()}>
        <Link href="#">
          <ArrowRight className="ml-2 h-4 w-4" />
          العودة إلى المكتبة
        </Link>
      </Button>
      <div>
        <h1 className="text-3xl font-bold font-headline">{lecture.title}</h1>
        <p className="text-muted-foreground">{lecture.description}</p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="aspect-[4/5] bg-muted rounded-lg flex items-center justify-center">
             <iframe 
                src={`${lecture.pdfUrl}#toolbar=0`} 
                title={lecture.title} 
                className="w-full h-full rounded-md"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between items-center">
         <Button variant="outline" asChild>
          <a href={lecture.pdfUrl} target="_blank" rel="noopener noreferrer">
            <Download className="ml-2 h-4 w-4" />
            تحميل PDF
          </a>
        </Button>
        <Button size="lg" asChild>
          <Link href={`/dashboard/exams/${lecture.id}`}>
            ابدأ الاختبار
            <NotebookPen className="mr-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
