'use server';

/**
 * @fileOverview An AI-powered tool to detect deforestation threats using satellite imagery.
 *
 * - detectDeforestationThreats - A function that analyzes satellite images to identify potential deforestation activities.
 * - DetectDeforestationThreatsInput - The input type for the detectDeforestationThreats function.
 * - DetectDeforestationThreatsOutput - The return type for the detectDeforestationThreats function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectDeforestationThreatsInputSchema = z.object({
  satelliteImageDataUri: z
    .string()
    .describe(
      "A satellite image of the forest area, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  locationDescription: z
    .string()
    .describe('A description of the location of the forest area.'),
  historicalData: z
    .string()
    .optional()
    .describe('Optional historical data about the forest area.'),
});
export type DetectDeforestationThreatsInput = z.infer<typeof DetectDeforestationThreatsInputSchema>;

const DetectDeforestationThreatsOutputSchema = z.object({
  threatDetected: z
    .boolean()
    .describe('Whether a deforestation threat has been detected.'),
  threatDescription: z
    .string()
    .describe('A description of the detected threat.'),
  confidenceLevel: z
    .number()
    .describe('The confidence level of the threat detection (0-1).'),
  suggestedActions: z
    .string()
    .describe('Suggested actions to address the detected threat.'),
});
export type DetectDeforestationThreatsOutput = z.infer<typeof DetectDeforestationThreatsOutputSchema>;

export async function detectDeforestationThreats(
  input: DetectDeforestationThreatsInput
): Promise<DetectDeforestationThreatsOutput> {
  return detectDeforestationThreatsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectDeforestationThreatsPrompt',
  input: {schema: DetectDeforestationThreatsInputSchema},
  output: {schema: DetectDeforestationThreatsOutputSchema},
  prompt: `You are an AI expert in detecting deforestation threats using satellite imagery.

You will analyze the provided satellite image and other information to determine if there are any potential deforestation activities or other threats to the forest.

Location Description: {{{locationDescription}}}
Satellite Image: {{media url=satelliteImageDataUri}}
Historical Data (if available): {{{historicalData}}}

Based on your analysis, provide the following:
- Whether a threat has been detected (threatDetected: boolean)
- A description of the detected threat (threatDescription: string)
- The confidence level of the threat detection (confidenceLevel: number, between 0 and 1)
- Suggested actions to address the detected threat (suggestedActions: string)

Ensure that the threatDescription and suggestedActions are clear and concise.
`,
});

const detectDeforestationThreatsFlow = ai.defineFlow(
  {
    name: 'detectDeforestationThreatsFlow',
    inputSchema: DetectDeforestationThreatsInputSchema,
    outputSchema: DetectDeforestationThreatsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
