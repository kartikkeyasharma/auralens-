'use server';

/**
 * @fileOverview A flow to suggest alternative AI models for a given task, along with explanations.
 *
 * - suggestAlternativeAIs - A function that suggests alternative AI models.
 * - SuggestAlternativeAIsInput - The input type for the suggestAlternativeAIs function.
 * - SuggestAlternativeAIsOutput - The return type for the suggestAlternativeAIs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAlternativeAIsInputSchema = z.object({
  taskType: z.string().describe('The type of task the user wants to perform (e.g., creative writing, research, coding).'),
  primaryModel: z.string().describe('The primary AI model recommended for the task.'),
});
export type SuggestAlternativeAIsInput = z.infer<typeof SuggestAlternativeAIsInputSchema>;

const SuggestAlternativeAIsOutputSchema = z.array(z.object({
  model: z.string().describe('The name of the alternative AI model.'),
  explanation: z.string().describe('A brief explanation of why this AI model is a good alternative for the task.'),
}));
export type SuggestAlternativeAIsOutput = z.infer<typeof SuggestAlternativeAIsOutputSchema>;

export async function suggestAlternativeAIs(input: SuggestAlternativeAIsInput): Promise<SuggestAlternativeAIsOutput> {
  return suggestAlternativeAIsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAlternativeAIsPrompt',
  input: {schema: SuggestAlternativeAIsInputSchema},
  output: {schema: SuggestAlternativeAIsOutputSchema},
  prompt: `Suggest up to three alternative AI models for the following type of task, other than the primary model {{primaryModel}}. Provide a brief explanation of why each model is a good fit for the task.

Task type: {{{taskType}}}

Format your response as a JSON array of objects, where each object has a "model" field and an "explanation" field.
`
});

const suggestAlternativeAIsFlow = ai.defineFlow(
  {
    name: 'suggestAlternativeAIsFlow',
    inputSchema: SuggestAlternativeAIsInputSchema,
    outputSchema: SuggestAlternativeAIsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
