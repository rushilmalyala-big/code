import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code, Sparkles, Book } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function DashboardPage() {
  const features = [
    {
      title: "Code Analyzer",
      description:
        "Get instant feedback on your code. Find errors, style issues, and get debugging suggestions.",
      link: "/analyzer",
      icon: Code,
      image: PlaceHolderImages.find((p) => p.id === "dashboard-analyzer"),
    },
    {
      title: "AI-Powered Exercises",
      description:
        "Generate infinite coding exercises for any topic and difficulty level.",
      link: "/exercises",
      icon: Sparkles,
      image: PlaceHolderImages.find((p) => p.id === "dashboard-exercises"),
    },
    {
      title: "Interactive Tutorials",
      description:
        "Learn new concepts with step-by-step guides and hands-on examples.",
      link: "/tutorials",
      icon: Book,
      image: PlaceHolderImages.find((p) => p.id === "dashboard-tutorials"),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <header className="p-8">
        <h1 className="text-4xl font-bold font-headline">Welcome to CodeSage</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Your personal AI-powered coding assistant. Start your learning journey
          today!
        </p>
      </header>
      <main className="flex-1 p-8 pt-0">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-md bg-primary/10 text-primary">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                {feature.image && (
                  <div className="relative w-full h-40 mb-4 rounded-md overflow-hidden">
                    <Image
                      src={feature.image.imageUrl}
                      alt={feature.description}
                      fill
                      className="object-cover"
                      data-ai-hint={feature.image.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={feature.link}>
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
