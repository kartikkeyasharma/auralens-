import { config } from 'dotenv';
config();

import '@/ai/flows/classify-task-type.ts';
import '@/ai/flows/recommend-suitable-ai.ts';
import '@/ai/flows/suggest-alternative-ais.ts';
import '@/ai/flows/enhance-prompt.ts';
import '@/ai/flows/check-response-quality.ts';
import '@/ai/flows/analyze-image.ts';
