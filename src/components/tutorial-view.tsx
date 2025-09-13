"use client";

import { useState } from "react";
import type { Tutorial } from "@/lib/tutorials";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Link from "next/link";

type TutorialViewProps = {
  tutorial: Tutorial;
};

export function TutorialView({ tutorial }: TutorialViewProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = tutorial.steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;
  const step = tutorial.steps[currentStep];

  const goToNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goToPrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="flex flex-col h-full p-4 md:p-8">
      <header className="mb-6">
        <Button asChild variant="ghost" className="mb-4 pl-0">
          <Link
            href="/tutorials"
            className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Tutorials
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline">{tutorial.title}</h1>
        <div className="flex items-center gap-4 mt-4">
          <Progress value={progress} className="w-full" />
          <span className="text-sm text-muted-foreground whitespace-nowrap">
            Step {currentStep + 1} / {totalSteps}
          </span>
        </div>
      </header>

      <div className="grid lg:grid-cols-2 gap-8 flex-1">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline">{step.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex-1">
            <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {step.content}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Code Example</CardTitle>
            <p className="text-sm text-muted-foreground">
              Try running this code in your browser's console!
            </p>
          </CardHeader>
          <CardContent>
            <pre className="font-code text-sm bg-muted/50 p-4 rounded-md overflow-x-auto">
              <code>{step.code}</code>
            </pre>
          </CardContent>
        </Card>
      </div>

      <footer className="mt-8 flex justify-between items-center">
        <Button onClick={goToPrev} disabled={currentStep === 0} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        {currentStep === totalSteps - 1 ? (
          <Button
            asChild
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Link href="/tutorials">
              <Check className="mr-2 h-4 w-4" />
              Finish Tutorial
            </Link>
          </Button>
        ) : (
          <Button onClick={goToNext}>
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </footer>
    </div>
  );
}
