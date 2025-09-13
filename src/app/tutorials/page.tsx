import { tutorials } from "@/lib/tutorials";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function TutorialsListPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="p-8">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-md bg-primary/10 text-primary">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-headline">
              Interactive Tutorials
            </h1>
            <p className="text-muted-foreground mt-1">
              Learn new skills with our step-by-step guides.
            </p>
          </div>
        </div>
      </header>
      <main className="flex-1 p-8 pt-0">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tutorials.map((tutorial) => (
            <Link
              href={`/tutorials/${tutorial.slug}`}
              key={tutorial.slug}
              className="group"
            >
              <Card className="h-full flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 hover:border-primary">
                <CardHeader>
                  <div className="flex justify-between items-start gap-2">
                    <CardTitle className="font-headline text-lg mb-2">
                      {tutorial.title}
                    </CardTitle>
                    <Badge variant="secondary" className="capitalize shrink-0">
                      {tutorial.language}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{tutorial.description}</p>
                </CardHeader>
                <div className="p-6 pt-0 flex items-center justify-end text-sm font-semibold text-primary">
                  Start Learning
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
