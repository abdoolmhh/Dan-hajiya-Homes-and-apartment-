'use server';
/**
 * @fileOverview Predicts future sales based on historical data.
 *
 * - predictFutureSales - A function that predicts future sales.
 * - PredictFutureSalesInput - The input type for the predictFutureSales function.
 * - PredictFutureSalesOutput - The return type for the predictFutureSales function.
 */

import {ai} from '@/ai/ai-instance';
import {z} from 'genkit';

const PredictFutureSalesInputSchema = z.object({
  historicalData: z
    .string()
    .describe('Historical sales data in JSON format.'),
});
export type PredictFutureSalesInput = z.infer<typeof PredictFutureSalesInputSchema>;

const PredictFutureSalesOutputSchema = z.object({
  predictedSales: z
    .string()
    .describe('Predicted future sales figures with explanations.'),
});
export type PredictFutureSalesOutput = z.infer<typeof PredictFutureSalesOutputSchema>;

export async function predictFutureSales(
  input: PredictFutureSalesInput
): Promise<PredictFutureSalesOutput> {
  return predictFutureSalesFlow(input);
}

const predictFutureSalesPrompt = ai.definePrompt({
  name: 'predictFutureSalesPrompt',
  input: {
    schema: z.object({
      historicalData: z
        .string()
        .describe('Historical sales data in JSON format.'),
    }),
  },
  output: {
    schema: z.object({
      predictedSales: z
        .string()
        .describe('Predicted future sales figures with explanations.'),
    }),
  },
  prompt: `You are an AI sales forecasting expert. Analyze the provided historical sales data and predict future sales trends.

Historical Data: {{{historicalData}}}

Provide a detailed prediction of future sales, including the reasoning behind your forecast.`,
});

const predictFutureSalesFlow = ai.defineFlow<
  typeof PredictFutureSalesInputSchema,
  typeof PredictFutureSalesOutputSchema
>(
  {
    name: 'predictFutureSalesFlow',
    inputSchema: PredictFutureSalesInputSchema,
    outputSchema: PredictFutureSalesOutputSchema,
  },
  async input => {
    const {output} = await predictFutureSalesPrompt(input);
    return output!;
  }
);
