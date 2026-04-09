
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeImageInputSchema = z.object({
  imageDataUri: z.string().describe("Image as a data URI."),
});
export type AnalyzeImageInput = z.infer<typeof AnalyzeImageInputSchema>;

const AnalyzeImageOutputSchema = z.object({
  imageOverview: z.string().describe('Short description of the image content.'),
  keyVisualDetails: z.string().describe('Details on composition and setting.'),
  colorAndMood: z.string().describe('Dominant colors and overall mood.'),
  possibleUseCases: z.string().describe('Suggestions for how to use the image.'),
  songSuggestion: z.string().describe('Song and artist suggestion.'),
  songYouTubeUrl: z.string().url().describe('Direct YouTube URL for the song.'),
});
export type AnalyzeImageOutput = z.infer<typeof AnalyzeImageOutputSchema>;

export async function analyzeImage(input: AnalyzeImageInput): Promise<AnalyzeImageOutput> {
  return analyzeImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeImagePrompt',
  input: { schema: AnalyzeImageInputSchema },
  output: { schema: AnalyzeImageOutputSchema },
  prompt: `Analyze the following image and provide descriptive insights.
{{media url=imageDataUri}}

Provide:
1. imageOverview: Clear description of main subject.
2. keyVisualDetails: Composition and lighting.
3. colorAndMood: Visual tone.
4. possibleUseCases: Branding or creative ideas.
5. songSuggestion: Exact song/artist matching the vibe.
6. songYouTubeUrl: Direct link to the song on YouTube.`,
});

const analyzeImageFlow = ai.defineFlow({
    name: 'analyzeImageFlow',
    inputSchema: AnalyzeImageInputSchema,
    outputSchema: AnalyzeImageOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
