'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting defense strategies based on attack simulation results.
 *
 * The flow takes attack simulation results as input and returns a set of suggested defense strategies.
 *
 * @fileOverview This file defines a Genkit flow for suggesting defense strategies based on attack simulation results.
 *
 * - `suggestDefenseStrategies`: A function that takes attack simulation results as input and returns suggested defense strategies.
 * - `SuggestDefenseStrategiesInput`: The input type for the `suggestDefenseStrategies` function.
 * - `SuggestDefenseStrategiesOutput`: The output type for the `suggestDefenseStrategies` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDefenseStrategiesInputSchema = z.object({
  attackType: z.string().describe('The type of attack that was simulated.'),
  networkTopology: z.string().describe('A description of the network topology.'),
  existingDefenses: z.string().describe('A description of the existing defenses in place.'),
  simulationResult: z.string().describe('The result of the attack simulation.'),
});
export type SuggestDefenseStrategiesInput = z.infer<typeof SuggestDefenseStrategiesInputSchema>;

const SuggestDefenseStrategiesOutputSchema = z.object({
  suggestedDefenses:
    z.array(z.string())
      .describe('A list of suggested defense strategies to mitigate the simulated attack.'),
  rationale: z.string().describe('The rationale behind the suggested defense strategies.'),
});
export type SuggestDefenseStrategiesOutput = z.infer<typeof SuggestDefenseStrategiesOutputSchema>;

export async function suggestDefenseStrategies(
  input: SuggestDefenseStrategiesInput
): Promise<SuggestDefenseStrategiesOutput> {
  return suggestDefenseStrategiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDefenseStrategiesPrompt',
  input: {schema: SuggestDefenseStrategiesInputSchema},
  output: {schema: SuggestDefenseStrategiesOutputSchema},
  prompt: `You are a cybersecurity expert. Based on the attack simulation results, suggest defense strategies to harden the network configuration.

Attack Type: {{{attackType}}}
Network Topology: {{{networkTopology}}}
Existing Defenses: {{{existingDefenses}}}
Simulation Result: {{{simulationResult}}}

Suggest at least three defense strategies to mitigate the attack. Provide a rationale for each suggested defense strategy.

Format your output as a JSON object with "suggestedDefenses" (an array of strings) and "rationale" (a string explaining the suggestions).`,
});

const suggestDefenseStrategiesFlow = ai.defineFlow(
  {
    name: 'suggestDefenseStrategiesFlow',
    inputSchema: SuggestDefenseStrategiesInputSchema,
    outputSchema: SuggestDefenseStrategiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
