// 'use server';
/**
 * @fileOverview An AI agent that analyzes market trends to provide insights for property investments.
 *
 * - analyzeMarketTrends - A function that analyzes market trends.
 * - AnalyzeMarketTrendsInput - The input type for the analyzeMarketTrends function.
 * - AnalyzeMarketTrendsOutput - The return type for the analyzeMarketTrends function.
 */

'use server';

import {ai} from '@/ai/ai-instance';
import {z} from 'genkit';

const AnalyzeMarketTrendsInputSchema = z.object({
  historicalData: z
    .string()
    .describe('Historical sales data, as a JSON string.'),
  currentMarketConditions: z
    .string()
    .describe('Description of current market conditions.'),
});
export type AnalyzeMarketTrendsInput = z.infer<typeof AnalyzeMarketTrendsInputSchema>;

const AnalyzeMarketTrendsOutputSchema = z.object({
  summary: z.string().describe('A summary of the market trends.'),
  keyInsights: z.array(z.string()).describe('Key insights from the analysis.'),
  recommendations: z.array(z.string()).describe('Recommendations for property investments.'),
});
export type AnalyzeMarketTrendsOutput = z.infer<typeof AnalyzeMarketTrendsOutputSchema>;

export async function analyzeMarketTrends(input: AnalyzeMarketTrendsInput): Promise<AnalyzeMarketTrendsOutput> {
  return analyzeMarketTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMarketTrendsPrompt',
  input: {
    schema: z.object({
      historicalData: z
        .string()
        .describe('Historical sales data, as a JSON string.'),
      currentMarketConditions: z
        .string()
        .describe('Description of current market conditions.'),
    }),
  },
  output: {
    schema: z.object({
      summary: z.string().describe('A summary of the market trends.'),
      keyInsights: z.array(z.string()).describe('Key insights from the analysis.'),
      recommendations: z.array(z.string()).describe('Recommendations for property investments.'),
    }),
  },
  prompt: `You are an expert real estate market analyst. Analyze the following market data and conditions to provide insights and recommendations.

Historical Data: {{{historicalData}}}

Current Market Conditions: {{{currentMarketConditions}}}

Provide a summary of the market trends, key insights, and recommendations for property investments.`,
});

const analyzeMarketTrendsFlow = ai.defineFlow<
  typeof AnalyzeMarketTrendsInputSchema,
  typeof AnalyzeMarketTrendsOutputSchema
>({
  name: 'analyzeMarketTrendsFlow',
  inputSchema: AnalyzeMarketTrendsInputSchema,
  outputSchema: AnalyzeMarketTrendsOutputSchema,
}, async input => {
  const {output} = await prompt(input);
  return output!;
});
