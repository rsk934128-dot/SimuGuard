'use server';

/**
 * @fileOverview A Genkit flow for AI-powered anomaly detection to identify potential security breaches.
 *
 * - aiDetectionAlert - A function that triggers the AI-based anomaly detection flow.
 * - AIDetectionAlertInput - The input type for the aiDetectionAlert function.
 * - AIDetectionAlertOutput - The return type for the aiDetectionAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDetectionAlertInputSchema = z.object({
  networkTelemetry: z.string().describe('Network telemetry data.'),
  userBehaviorAnalytics: z.string().describe('User behavior analytics data.'),
  threatIntelligence: z.string().describe('Threat intelligence data.'),
});

export type AIDetectionAlertInput = z.infer<typeof AIDetectionAlertInputSchema>;

const AIDetectionAlertOutputSchema = z.object({
  anomalyDetected: z.boolean().describe('Indicates whether an anomaly was detected.'),
  anomalyScore: z.number().describe('The anomaly score (0-1) indicating the severity of the anomaly.'),
  explanation: z.string().describe('Explanation of why the anomaly was detected.'),
});

export type AIDetectionAlertOutput = z.infer<typeof AIDetectionAlertOutputSchema>;

export async function aiDetectionAlert(input: AIDetectionAlertInput): Promise<AIDetectionAlertOutput> {
  return aiDetectionAlertFlow(input);
}

const aiDetectionAlertPrompt = ai.definePrompt({
  name: 'aiDetectionAlertPrompt',
  input: {schema: AIDetectionAlertInputSchema},
  output: {schema: AIDetectionAlertOutputSchema},
  prompt: `You are a cybersecurity analyst. Analyze the following data to detect anomalies:\n\nNetwork Telemetry: {{{networkTelemetry}}}\nUser Behavior Analytics: {{{userBehaviorAnalytics}}}\nThreat Intelligence: {{{threatIntelligence}}}\n\nBased on this information, determine if an anomaly is present. Provide an anomaly score between 0 and 1, where 1 indicates a high severity anomaly. Explain your reasoning.\n\nAnomaly Detected: {{anomalyDetected}}\nAnomaly Score: {{anomalyScore}}\nExplanation: {{explanation}}`,
});

const aiDetectionAlertFlow = ai.defineFlow(
  {
    name: 'aiDetectionAlertFlow',
    inputSchema: AIDetectionAlertInputSchema,
    outputSchema: AIDetectionAlertOutputSchema,
  },
  async input => {
    const {output} = await aiDetectionAlertPrompt(input);
    return output!;
  }
);
