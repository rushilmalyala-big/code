import { CodeAnalyzer } from "@/components/code-analyzer";
import { Bug } from "lucide-react";

export default function AnalyzerPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="p-8">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-md bg-primary/10 text-primary">
            <Bug className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-headline">Code Analyzer</h1>
            <p className="text-muted-foreground mt-1">
              Analyze your code for errors and get AI-powered debugging
              suggestions.
            </p>
          </div>
        </div>
      </header>
      <main className="flex-1 p-8 pt-0">
        <CodeAnalyzer />
      </main>
    </div>
  );
}
