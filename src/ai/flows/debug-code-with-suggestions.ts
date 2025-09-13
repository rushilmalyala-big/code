'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing debugging suggestions for code.
 *
 * - debugCodeWithSuggestions - A function that takes code as input and returns debugging suggestions.
 * - DebugCodeWithSuggestionsInput - The input type for the debugCodeWithSuggestions function.
 * - DebugCodeWithSuggestionsOutput - The return type for the debugCodeWithSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DebugCodeWithSuggestionsInputSchema = z.object({
  code: z.string().describe('The code to debug.'),
  language: z.string().describe('The programming language of the code.'),
});
export type DebugCodeWithSuggestionsInput = z.infer<typeof DebugCodeWithSuggestionsInputSchema>;

const DebugCodeWithSuggestionsOutputSchema = z.object({
  suggestions: z.string().describe('Debugging suggestions for the code.'),
  explanation: z.string().describe('Explanation of the suggestions and potential errors.'),
});
export type DebugCodeWithSuggestionsOutput = z.infer<typeof DebugCodeWithSuggestionsOutputSchema>;

export async function debugCodeWithSuggestions(
  input: DebugCodeWithSuggestionsInput
): Promise<DebugCodeWithSuggestionsOutput> {
  return debugCodeWithSuggestionsFlow(input);
}

const debugCodeWithSuggestionsPrompt = ai.definePrompt({
  name: 'debugCodeWithSuggestionsPrompt',
  input: {schema: DebugCodeWithSuggestionsInputSchema},
  output: {schema: DebugCodeWithSuggestionsOutputSchema},
  prompt: `You are an AI debugging assistant. Analyze the following code and provide debugging suggestions and explanations.

Language: {{{language}}}
Code: {{{code}}}

Provide suggestions on how to improve the code, fix errors, and enhance its functionality. Explain the reasoning behind your suggestions, potential errors, and how to resolve them.
`,
});

const debugCodeWithSuggestionsFlow = ai.defineFlow(
  {
    name: 'debugCodeWithSuggestionsFlow',
    inputSchema: DebugCodeWithSuggestionsInputSchema,
    outputSchema: DebugCodeWithSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await debugCodeWithSuggestionsPrompt(input);
    return output!;
  }
);
