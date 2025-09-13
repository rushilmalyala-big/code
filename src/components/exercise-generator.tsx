"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateExerciseAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { GenerateCodingExerciseOutput } from "@/ai/flows/generate-coding-exercises";

const formSchema = z.object({
  topic: z.string().min(3, "Please enter a topic."),
  difficulty: z.enum(["easy", "medium", "hard"]),
});

export function ExerciseGenerator() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<GenerateCodingExerciseOutput | null>(
    null
  );
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
      difficulty: "easy",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setResult(null);
    startTransition(async () => {
      const response = await generateExerciseAction(values);
      if (response.error) {
        toast({
          variant: "destructive",
          title: "Generation Failed",
          description: response.error,
        });
      } else if (response.data) {
        setResult(response.data);
      }
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>Generate an Exercise</CardTitle>
          <CardDescription>
            Tell the AI what you want to practice.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., 'JavaScript arrays', 'Python dictionaries'"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="difficulty"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Difficulty</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a difficulty" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="easy">Easy</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-8">
        {isPending && (
          <Card className="flex flex-col items-center justify-center min-h-[300px]">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">
              Generating your exercise...
            </p>
          </Card>
        )}
        {result ? (
          <Card>
            <CardHeader>
              <CardTitle>Your Custom Exercise</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Exercise:</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {result.exercise}
                </p>
              </div>
              <Accordion type="single" collapsible>
                <AccordionItem value="solution">
                  <AccordionTrigger className="text-accent-foreground hover:no-underline font-semibold">
                    Show Solution
                  </AccordionTrigger>
                  <AccordionContent>
                    <pre className="font-code text-sm bg-muted/50 p-4 rounded-md whitespace-pre-wrap">
                      {result.solution}
                    </pre>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        ) : (
          !isPending && (
            <Card className="flex flex-col items-center justify-center text-center p-8 min-h-[300px]">
              <div className="p-4 bg-primary/10 rounded-full">
                <Sparkles className="h-12 w-12 text-primary" />
              </div>
              <h3 className="mt-6 text-lg font-semibold">Ready to Generate</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Choose a topic and difficulty to create a new coding challenge.
              </p>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
