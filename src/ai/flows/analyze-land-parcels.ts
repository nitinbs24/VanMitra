'use server';

/**
 * @fileOverview Analyzes land parcels using AI to identify key features and usage patterns.
 *
 * - analyzeLandParcel - A function that analyzes a land parcel and identifies its features and usage patterns.
 * - AnalyzeLandParcelInput - The input type for the analyzeLandParcel function.
 * - AnalyzeLandParcelOutput - The return type for the analyzeLandParcel function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeLandParcelInputSchema = z.object({
  satelliteImageDataUri: z
    .string()
    .describe(
      "A satellite image of the land parcel, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  parcelDescription: z.string().describe('A description of the land parcel.'),
});
export type AnalyzeLandParcelInput = z.infer<typeof AnalyzeLandParcelInputSchema>;

const AnalyzeLandParcelOutputSchema = z.object({
  keyFeatures: z
    .array(z.string())
    .describe('Key features identified in the land parcel.'),
  usagePatterns: z
    .array(z.string())
    .describe('Usage patterns observed in the land parcel.'),
  fraComplianceRisks: z
    .array(z.string())
    .describe(
      'Potential risks related to compliance with the Forest Rights Act (FRA).' + 
      'Each risk should be a string that explains the potential compliance issue in detail.'
    ),
  landDisputePotential: z.string().describe(
    'A brief assessment of the potential for land disputes, considering the identified features and usage patterns.'
  )
});
export type AnalyzeLandParcelOutput = z.infer<typeof AnalyzeLandParcelOutputSchema>;

export async function analyzeLandParcel(input: AnalyzeLandParcelInput): Promise<AnalyzeLandParcelOutput> {
  return analyzeLandParcelFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeLandParcelPrompt',
  input: {schema: AnalyzeLandParcelInputSchema},
  output: {schema: AnalyzeLandParcelOutputSchema},
  prompt: `You are an expert in analyzing land parcels using satellite imagery and AI.

You will analyze the provided satellite image and description to identify key features,
usage patterns, potential FRA compliance risks, and the potential for land disputes.

Analyze the following land parcel:

Description: {{{parcelDescription}}}
Image: {{media url=satelliteImageDataUri}}

Output your findings in JSON format. Be very specific with the land dispute potentials and FRA compliance risks.
`,
});

const analyzeLandParcelFlow = ai.defineFlow(
  {
    name: 'analyzeLandParcelFlow',
    inputSchema: AnalyzeLandParcelInputSchema,
    outputSchema: AnalyzeLandParcelOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
