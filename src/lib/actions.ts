"use server";

import {
  debugCodeWithSuggestions,
  type DebugCodeWithSuggestionsInput,
} from "@/ai/flows/debug-code-with-suggestions";
import {
  generateCodingExercise,
  type GenerateCodingExerciseInput,
} from "@/ai/flows/generate-coding-exercises";
import { z } from "zod";

export async function analyzeCodeAction(values: DebugCodeWithSuggestionsInput) {
  try {
    const result = await debugCodeWithSuggestions(values);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: "Failed to analyze code. Please try again." };
  }
}

export async function generateExerciseAction(values: GenerateCodingExerciseInput) {
  try {
    const result = await generateCodingExercise(values);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate exercise. Please try again." };
  }
}
