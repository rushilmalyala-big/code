'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating coding exercises based on a selected topic and difficulty level.
 *
 * - generateCodingExercise - A function that generates a coding exercise.
 * - GenerateCodingExerciseInput - The input type for the generateCodingExercise function.
 * - GenerateCodingExerciseOutput - The return type for the generateCodingExercise function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCodingExerciseInputSchema = z.object({
  topic: z.string().describe('The topic for the coding exercise.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).describe('The difficulty level of the coding exercise.'),
});
export type GenerateCodingExerciseInput = z.infer<typeof GenerateCodingExerciseInputSchema>;

const GenerateCodingExerciseOutputSchema = z.object({
  exercise: z.string().describe('The generated coding exercise.'),
  solution: z.string().describe('The solution to the generated coding exercise.'),
});
export type GenerateCodingExerciseOutput = z.infer<typeof GenerateCodingExerciseOutputSchema>;

export async function generateCodingExercise(input: GenerateCodingExerciseInput): Promise<GenerateCodingExerciseOutput> {
  return generateCodingExerciseFlow(input);
}

const generateCodingExercisePrompt = ai.definePrompt({
  name: 'generateCodingExercisePrompt',
  input: {schema: GenerateCodingExerciseInputSchema},
  output: {schema: GenerateCodingExerciseOutputSchema},
  prompt: `You are a coding exercise generator. Generate a coding exercise based on the following topic and difficulty level.

Topic: {{{topic}}}
Difficulty: {{{difficulty}}}

Exercise:
Solution: `,
});

const generateCodingExerciseFlow = ai.defineFlow(
  {
    name: 'generateCodingExerciseFlow',
    inputSchema: GenerateCodingExerciseInputSchema,
    outputSchema: GenerateCodingExerciseOutputSchema,
  },
  async input => {
    const {output} = await generateCodingExercisePrompt(input);
    return output!;
  }
);
