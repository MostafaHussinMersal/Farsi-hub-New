import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { games } from "@/lib/placeholder-data";
import Image from "next/image";
import Link from "next/link";
import { Gamepad2 } from "lucide-react";

export default function GamesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Educational Games</h1>
        <p className="text-muted-foreground">Reinforce your learning with these fun and interactive games.</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {games.map(game => (
          <Card key={game.id} className="flex flex-col">
            <CardHeader>
              <div className="aspect-video relative">
                <Image 
                  src={game.image} 
                  alt={game.title}
                  fill
                  data-ai-hint={game.aiHint}
                  className="rounded-md object-cover"
                />
              </div>
              <CardTitle className="pt-4 font-headline">{game.title}</CardTitle>
              <CardDescription>{game.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow" />
            <CardFooter>
              <Button asChild className="w-full">
                <Link href="#">
                  Play Now <Gamepad2 className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
