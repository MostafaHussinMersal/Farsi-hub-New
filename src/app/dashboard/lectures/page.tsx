import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { lectures } from "@/lib/placeholder-data";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function LecturesPage() {
  const semesters = [...new Set(lectures.map(l => l.semester))];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">المحاضرات الدراسية</h1>
        <p className="text-muted-foreground">تصفح المحاضرات حسب الفصل الدراسي والمادة.</p>
      </div>
      
      {semesters.map(semester => (
        <div key={semester}>
          <h2 className="text-2xl font-bold font-headline mb-4">{semester}</h2>
          <Accordion type="multiple" className="w-full space-y-4">
            {[...new Set(lectures.filter(l => l.semester === semester).map(l => l.subject))].map(subject => (
              <AccordionItem value={subject} key={subject}>
                <AccordionTrigger className="bg-card p-4 rounded-md font-bold text-lg">
                  {subject}
                </AccordionTrigger>
                <AccordionContent className="pt-4">
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {lectures.filter(l => l.semester === semester && l.subject === subject).map(lecture => (
                      <Card key={lecture.id} className="flex flex-col">
                        <CardHeader>
                          <div className="aspect-video relative">
                            <Image 
                              src={lecture.image} 
                              alt={lecture.title} 
                              fill
                              data-ai-hint={lecture.aiHint}
                              className="rounded-md object-cover"
                            />
                          </div>
                          <CardTitle className="pt-4 font-headline">{lecture.title}</CardTitle>
                          <CardDescription>{lecture.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow" />
                        <CardFooter>
                          <Button asChild className="w-full">
                            <Link href={`/dashboard/lectures/${lecture.id}`}>
                              ابدأ المحاضرة <ArrowLeft className="mr-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}
    </div>
  );
}
