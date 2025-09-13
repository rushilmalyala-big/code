"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { analyzeCodeAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { CodeEditor } from "@/components/code-editor";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Sparkles, Terminal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { DebugCodeWithSuggestionsOutput } from "@/ai/flows/debug-code-with-suggestions";

const languages = ["javascript", "python", "typescript", "html", "css", "java", "c++", "go"];

const formSchema = z.object({
  code: z.string().min(10, "Please enter some code to analyze."),
  language: z.string().min(1, "Please select a language."),
});

export function CodeAnalyzer() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<DebugCodeWithSuggestionsOutput | null>(
    null
  );
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: "",
      language: "javascript",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setResult(null);
    startTransition(async () => {
      const response = await analyzeCodeAction(values);
      if (response.error) {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: response.error,
        });
      } else if (response.data) {
        setResult(response.data);
      }
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle>Your Code</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6 flex flex-col flex-1"
            >
              <FormField
                control={form.control}
                name="language"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Language</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem
                            key={lang}
                            value={lang}
                            className="capitalize"
                          >
                            {lang}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem className="flex flex-col flex-1">
                    <FormLabel>Code Editor</FormLabel>
                    <FormControl>
                      <CodeEditor
                        placeholder="Paste your code here..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full mt-auto">
                {isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Analyze Code
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-8 sticky top-8">
        {isPending && (
          <Card className="flex flex-col items-center justify-center min-h-[400px]">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">
              AI is analyzing your code...
            </p>
          </Card>
        )}
        {result ? (
          <Card>
            <CardHeader>
              <CardTitle>Analysis Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Sparkles className="h-4 w-4" />
                <AlertTitle>Debugging Suggestions</AlertTitle>
                <AlertDescription>
                  <pre className="font-mono text-sm whitespace-pre-wrap p-2 bg-muted/50 rounded-sm">
                    {result.suggestions}
                  </pre>
                </AlertDescription>
              </Alert>
              <Alert>
                <Terminal className="h-4 w-4" />
                <AlertTitle>Explanation</AlertTitle>
                <AlertDescription>
                  <p className="whitespace-pre-wrap">{result.explanation}</p>
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        ) : (
          !isPending && (
            <Card className="flex flex-col items-center justify-center text-center p-8 min-h-[400px] bg-card/50 border-dashed">
              <div className="p-4 bg-primary/10 rounded-full">
                <Sparkles className="h-12 w-12 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Ready for Analysis</h3>
              <p className="mt-2 text-muted-foreground max-w-xs mx-auto">
                Enter your code and select a language, then click &quot;Analyze
                Code&quot; to see the magic happen.
              </p>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
