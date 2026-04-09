'use server';

/**
 * @fileOverview Classifies the task type of a given prompt.
 *
 * - classifyTaskType - A function that classifies the task type of a prompt.
 * - ClassifyTaskTypeInput - The input type for the classifyTaskType function.
 * - ClassifyTaskTypeOutput - The return type for the classifyTaskType function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyTaskTypeInputSchema = z.object({
  prompt: z.string().describe('The prompt to classify.'),
});
export type ClassifyTaskTypeInput = z.infer<typeof ClassifyTaskTypeInputSchema>;

const ClassifyTaskTypeOutputSchema = z.object({
  taskType: z
    .enum([
      'creative writing',
      'research',
      'coding',
      'summary',
      'explanation',
      'other',
    ])
    .describe('The classified task type of the prompt.'),
});
export type ClassifyTaskTypeOutput = z.infer<typeof ClassifyTaskTypeOutputSchema>;

export async function classifyTaskType(input: ClassifyTaskTypeInput): Promise<ClassifyTaskTypeOutput> {
  return classifyTaskTypeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyTaskTypePrompt',
  input: {schema: ClassifyTaskTypeInputSchema},
  output: {schema: ClassifyTaskTypeOutputSchema},
  prompt: `Classify the following prompt into one of the following categories: creative writing, research, coding, summary, explanation, or other.\n\nPrompt: {{{prompt}}}`,
});

const classifyTaskTypeFlow = ai.defineFlow(
  {
    name: 'classifyTaskTypeFlow',
    inputSchema: ClassifyTaskTypeInputSchema,
    outputSchema: ClassifyTaskTypeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
