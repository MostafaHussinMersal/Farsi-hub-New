import { lectures } from "@/lib/placeholder-data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { NotebookPen, ArrowLeft } from "lucide-react";

export default function LectureDetailPage({ params }: { params: { id: string } }) {
  const lecture = lectures.find(l => l.id === params.id);

  if (!lecture) {
    notFound();
  }

  return (
    <div className="space-y-6">
       <Button variant="outline" asChild>
        <Link href="/dashboard/lectures">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Library
        </Link>
      </Button>
      <div>
        <h1 className="text-3xl font-bold font-headline">{lecture.title}</h1>
        <p className="text-muted-foreground">{lecture.description}</p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
             <Image 
                src={lecture.image} 
                alt={lecture.title} 
                width={800}
                height={450}
                data-ai-hint={lecture.aiHint}
                className="rounded-md object-cover"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button size="lg" asChild>
          <Link href={`/dashboard/exams/${lecture.id}`}>
            Start Exam
            <NotebookPen className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
