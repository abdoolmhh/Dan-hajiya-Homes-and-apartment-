'use server';

/**
 * @fileOverview Summarizes property reports using AI to extract key information.
 *
 * - summarizePropertyReports - A function that handles the summarization of property reports.
 * - SummarizePropertyReportsInput - The input type for the summarizePropertyReports function.
 * - SummarizePropertyReportsOutput - The return type for the summarizePropertyReports function.
 */

import {ai} from '@/ai/ai-instance';
import {z} from 'genkit';

const SummarizePropertyReportsInputSchema = z.object({
  reportText: z
    .string()
    .describe('The text content of the property report to be summarized.'),
});
export type SummarizePropertyReportsInput = z.infer<
  typeof SummarizePropertyReportsInputSchema
>;

const SummarizePropertyReportsOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the key information in the property report.'),
});
export type SummarizePropertyReportsOutput = z.infer<
  typeof SummarizePropertyReportsOutputSchema
>;

export async function summarizePropertyReports(
  input: SummarizePropertyReportsInput
): Promise<SummarizePropertyReportsOutput> {
  return summarizePropertyReportsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePropertyReportsPrompt',
  input: {
    schema: z.object({
      reportText: z
        .string()
        .describe('The text content of the property report to be summarized.'),
    }),
  },
  output: {
    schema: z.object({
      summary: z
        .string()
        .describe('A concise summary of the key information in the property report.'),
    }),
  },
  prompt: `You are an AI assistant tasked with summarizing property reports.

  Please provide a concise summary of the following property report, extracting the key information:

  Report:
  {{reportText}}`,
});

const summarizePropertyReportsFlow = ai.defineFlow<
  typeof SummarizePropertyReportsInputSchema,
  typeof SummarizePropertyReportsOutputSchema
>({
  name: 'summarizePropertyReportsFlow',
  inputSchema: SummarizePropertyReportsInputSchema,
  outputSchema: SummarizePropertyReportsOutputSchema,
},
async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
