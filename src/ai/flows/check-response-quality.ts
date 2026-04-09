'use server';

/**
 * @fileOverview A flow to analyze AI-generated responses for potential quality and risk issues.
 *
 * - checkResponseQuality - A function that analyzes an AI-generated response.
 * - CheckResponseQualityInput - The input type for the checkResponseQuality function.
 * - CheckResponseQualityOutput - The return type for the checkResponseQuality function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CheckResponseQualityInputSchema = z.object({
  response: z.string().describe('The AI-generated response to analyze.'),
});
export type CheckResponseQualityInput = z.infer<
  typeof CheckResponseQualityInputSchema
>;

const CheckResponseQualityOutputSchema = z.object({
  biasIndicators: z
    .string()
    .describe(
      'Analysis of potential bias, like one-sided language or assumptions.'
    ),
  errorsAndWeaknesses: z
    .string()
    .describe(
      'Analysis of possible errors, such as vague statements or overconfidence.'
    ),
  completenessCheck: z
    .string()
    .describe(
      'Assessment of whether the response fully addresses the likely user query.'
    ),
  guidance: z
    .array(z.string())
    .describe('Actionable suggestions for the user.'),
});
export type CheckResponseQualityOutput = z.infer<
  typeof CheckResponseQualityOutputSchema
>;

export async function checkResponseQuality(
  input: CheckResponseQualityInput
): Promise<CheckResponseQualityOutput> {
  return checkResponseQualityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkResponseQualityPrompt',
  input: { schema: CheckResponseQualityInputSchema },
  output: { schema: CheckResponseQualityOutputSchema },
  prompt: `You are an expert at critically evaluating AI-generated text. Analyze the following response. Your goal is to help a user identify potential issues and risks, not to verify facts. Use cautious and neutral language (e.g., "may contain," "potentially," "consider").

AI Response to analyze:
"{{{response}}}"

Based on the response, provide the following analysis:

1.  **biasIndicators**: Identify potential bias indicators. Look for one-sided or opinion-heavy language, strong claims without explanation, or cultural/regional assumptions. If none, state that the tone appears balanced.
    - Example Output: "This response may lean toward a single perspective. It uses strong language without presenting alternative viewpoints."

2.  **errorsAndWeaknesses**: Identify possible errors and weaknesses. Look for vague statements, missing examples, overconfidence without evidence, or logical gaps.
    - Example Output: "Some claims lack supporting details or examples, which could make them difficult to verify."

3.  **completenessCheck**: Check for completeness. Assess if the response seems to fully address a likely user question. Are important aspects missing? Is the depth appropriate?
    - Example Output: "The response covers the topic partially but seems to miss key points about [mention missing aspect]."

4.  **guidance**: Provide a list of short, clear, actionable suggestions for the user to improve their critical evaluation.
    - Example suggestions: "Consider verifying factual claims with reliable sources.", "Adding alternative viewpoints may improve balance.", "This response is better suited for brainstorming, not for final submission without further review."

Return the entire analysis as a single JSON object.`,
});

const checkResponseQualityFlow = ai.defineFlow(
  {
    name: 'checkResponseQualityFlow',
    inputSchema: CheckResponseQualityInputSchema,
    outputSchema: CheckResponseQualityOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
