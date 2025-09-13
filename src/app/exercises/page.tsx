import { ExerciseGenerator } from "@/components/exercise-generator";
import { Sparkles } from "lucide-react";

export default function ExercisesPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="p-8">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-md bg-primary/10 text-primary">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-headline">
              Exercise Generator
            </h1>
            <p className="text-muted-foreground mt-1">
              Create custom coding challenges with our AI-powered generator.
            </p>
          </div>
        </div>
      </header>
      <main className="flex-1 p-8 pt-0">
        <ExerciseGenerator />
      </main>
    </div>
  );
}
