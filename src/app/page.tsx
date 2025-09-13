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
import { ArrowRight, Code, Sparkles, Book, Rocket } from "lucide-react";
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

  const gettingStartedImage = PlaceHolderImages.find(p => p.id === "dashboard-hero");

  return (
    <div className="flex flex-col h-full">
      <main className="flex-1 p-8">
        <div className="relative rounded-xl overflow-hidden mb-12">
          {gettingStartedImage && (
            <Image
              src={gettingStartedImage.imageUrl}
              alt={gettingStartedImage.description}
              fill
              className="object-cover"
              data-ai-hint={gettingStartedImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="relative p-8 md:p-12 text-white flex flex-col items-start">
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-shadow">
              Welcome to CodeSage
            </h1>
            <p className="text-lg md:text-xl max-w-2xl text-shadow">
              Your personal AI-powered coding assistant. Sharpen your skills,
              debug with ease, and learn at your own pace.
            </p>
            <Button asChild className="mt-6 text-lg px-8 py-6 bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/tutorials">
                Start Learning <Rocket className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="flex flex-col overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-card/80 backdrop-blur-sm"
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-md bg-primary/10 text-primary">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-headline text-xl">
                    {feature.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="ghost" className="w-full justify-start text-primary hover:text-primary">
                  <Link href={feature.link}>
                    Get Started <ArrowRight className="ml-auto h-4 w-4" />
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
