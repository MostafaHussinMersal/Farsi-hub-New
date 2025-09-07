import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { lectures } from "@/lib/placeholder-data";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LecturesPage() {
  const categories = [...new Set(lectures.map(l => l.category))];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Lecture Library</h1>
        <p className="text-muted-foreground">Browse through all available lectures.</p>
      </div>
      
      {categories.map(category => (
        <div key={category} className="space-y-4">
          <h2 className="text-2xl font-bold font-headline">{category}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lectures.filter(l => l.category === category).map(lecture => (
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
                      Start Lecture <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
