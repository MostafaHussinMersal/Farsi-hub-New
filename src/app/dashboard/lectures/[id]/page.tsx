import { lectures } from "@/lib/placeholder-data";
import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { NotebookPen, ArrowRight, FileText } from "lucide-react";

export default function LectureDetailPage({ params }: { params: { id: string } }) {
  const lecture = lectures.find(l => l.id === params.id);

  if (!lecture) {
    notFound();
  }

  return (
    <div className="space-y-6">
       <Button variant="outline" asChild>
        <Link href="/dashboard/lectures">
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

      <div className="flex justify-end">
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
