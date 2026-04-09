'use server';

/**
 * @fileOverview A flow to recommend a suitable AI model based on the classified task type.
 *
 * - recommendSuitableAI - A function that handles the AI model recommendation process.
 * - RecommendSuitableAIInput - The input type for the recommendSuitableAI function.
 * - RecommendSuitableAIOutput - The return type for the recommendSuitableAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendSuitableAIInputSchema = z.object({
  taskType: z
    .string()
    .describe("The classified task type (e.g., creative writing, research, coding)."),
  prompt: z.string().describe('The original user prompt.'),
});
export type RecommendSuitableAIInput = z.infer<typeof RecommendSuitableAIInputSchema>;

const RecommendSuitableAIOutputSchema = z.object({
  recommendedModel: z.string().describe('The recommended AI model for the task.'),
  explanation: z.string().describe('Explanation of why this AI is a good fit.'),
  alternativeModels: z.array(z.string()).optional().describe('Optional alternative AI suggestions.'),
});
export type RecommendSuitableAIOutput = z.infer<typeof RecommendSuitableAIOutputSchema>;

export async function recommendSuitableAI(input: RecommendSuitableAIInput): Promise<RecommendSuitableAIOutput> {
  return recommendSuitableAIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendSuitableAIPrompt',
  input: {schema: RecommendSuitableAIInputSchema},
  output: {schema: RecommendSuitableAIOutputSchema},
  prompt: `Based on the identified task type "{{taskType}}" from the user's prompt: "{{prompt}}", recommend the most suitable AI model and provide a short explanation of why it's a good fit.  Also provide optional alternative AI suggestions for comparison.

Ensure the output is formatted as a JSON object:
{
  "recommendedModel": "model name",
  "explanation": "why this model is suitable",
  "alternativeModels": ["alternative model 1", "alternative model 2"]
}
`,
});

const recommendSuitableAIFlow = ai.defineFlow(
  {
    name: 'recommendSuitableAIFlow',
    inputSchema: RecommendSuitableAIInputSchema,
    outputSchema: RecommendSuitableAIOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
