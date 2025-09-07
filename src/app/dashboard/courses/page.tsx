import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { courses } from "@/lib/placeholder-data";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CoursesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Training Courses</h1>
        <p className="text-muted-foreground">Explore supplementary courses to specialize your skills.</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map(course => (
          <Card key={course.id} className="flex flex-col">
            <CardHeader>
              <div className="aspect-video relative">
                <Image 
                  src={course.image} 
                  alt={course.title}
                  fill
                  data-ai-hint={course.aiHint}
                  className="rounded-md object-cover"
                />
              </div>
              <CardTitle className="pt-4 font-headline">{course.title}</CardTitle>
              <CardDescription>{course.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow" />
            <CardFooter>
              <Button asChild className="w-full">
                <Link href="#">
                  Enroll Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
