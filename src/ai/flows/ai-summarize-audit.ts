'use server';

/**
 * @fileOverview A flow that summarizes audit trails using AI to highlight key findings and potential compliance issues.
 *
 * - aiSummarizeAudit - A function that takes audit trails as input and returns a summary.
 * - AISummarizeAuditInput - The input type for the aiSummarizeAudit function.
 * - AISummarizeAuditOutput - The return type for the aiSummarizeAudit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const AISummarizeAuditInputSchema = z.object({
  auditTrails: z.string().describe('The audit trails to summarize.'),
});
export type AISummarizeAuditInput = z.infer<typeof AISummarizeAuditInputSchema>;

const AISummarizeAuditOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of the audit trails, highlighting key findings and potential compliance issues.'
    ),
});
export type AISummarizeAuditOutput = z.infer<typeof AISummarizeAuditOutputSchema>;

export async function aiSummarizeAudit(
  input: AISummarizeAuditInput
): Promise<AISummarizeAuditOutput> {
  return aiSummarizeAuditFlow(input);
}

const summarizeAuditPrompt = ai.definePrompt({
  name: 'summarizeAuditPrompt',
  input: {schema: AISummarizeAuditInputSchema},
  output: {schema: AISummarizeAuditOutputSchema},
  prompt: `You are a compliance officer. You will summarize the generated audit trails, highlighting key findings and potential compliance issues.\n\nAudit Trails: {{{auditTrails}}}`,
});

const aiSummarizeAuditFlow = ai.defineFlow(
  {
    name: 'aiSummarizeAuditFlow',
    inputSchema: AISummarizeAuditInputSchema,
    outputSchema: AISummarizeAuditOutputSchema,
  },
  async input => {
    const {output} = await summarizeAuditPrompt(input);
    return output!;
  }
);
