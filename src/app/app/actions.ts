
"use server";

import { classifyTaskType } from "@/ai/flows/classify-task-type";
import { recommendSuitableAI, type RecommendSuitableAIOutput } from "@/ai/flows/recommend-suitable-ai";
import { enhancePrompt, type EnhancePromptOutput } from "@/ai/flows/enhance-prompt";
import { checkResponseQuality, type CheckResponseQualityOutput } from "@/ai/flows/check-response-quality";
import { analyzeImage, type AnalyzeImageOutput } from "@/ai/flows/analyze-image";

export async function getRecommendation(prompt: string): Promise<RecommendSuitableAIOutput> {
  try {
    const classification = await classifyTaskType({ prompt });
    const { taskType } = classification;
    if (!taskType) throw new Error("Could not classify the task type.");
    const recommendation = await recommendSuitableAI({ taskType, prompt });
    if (!recommendation || !recommendation.recommendedModel) throw new Error("Could not generate a recommendation.");
    return recommendation;
  } catch (error) {
    console.error("Error in getRecommendation action:", error);
    throw new Error("An unexpected error occurred while processing your request.");
  }
}

export async function getEnhancedPrompt(prompt: string): Promise<EnhancePromptOutput> {
  try {
    const result = await enhancePrompt({ prompt });
    if (!result || !result.enhancedPrompt) throw new Error("Could not enhance the prompt.");
    return result;
  } catch (error) {
    console.error("Error in getEnhancedPrompt action:", error);
    throw new Error("An unexpected error occurred while enhancing your prompt.");
  }
}

export async function getResponseQualityCheck(response: string): Promise<CheckResponseQualityOutput> {
  try {
    const result = await checkResponseQuality({ response });
    if (!result) throw new Error('Could not analyze the response.');
    return result;
  } catch (error) {
    console.error('Error in getResponseQualityCheck action:', error);
    throw new Error('An unexpected error occurred while analyzing your response.');
  }
}

export async function getImageAnalysis(imageDataUri: string): Promise<AnalyzeImageOutput> {
  try {
    const result = await analyzeImage({ imageDataUri });
    if (!result) throw new Error('Could not analyze the image.');
    return result;
  } catch (error) {
    console.error('Error in getImageAnalysis action:', error);
    throw new Error('An unexpected error occurred while analyzing your image.');
  }
}
