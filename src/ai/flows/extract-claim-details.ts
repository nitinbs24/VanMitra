'use server';

/**
 * @fileOverview Extracts claim details from a document using OCR.
 *
 * - extractClaimDetails - A function that performs OCR on a document to extract claim information.
 * - ExtractClaimDetailsInput - The input type for the extractClaimDetails function.
 * - ExtractClaimDetailsOutput - The return type for the extractClaimDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractClaimDetailsInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A claim document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractClaimDetailsInput = z.infer<
  typeof ExtractClaimDetailsInputSchema
>;

const ExtractClaimDetailsOutputSchema = z.object({
  claimantName: z.string().describe("The name of the claimant or community."),
  fatherOrHusbandName: z.string().describe("The father's or husband's name, if available.").optional(),
  claimType: z.enum(['IFR', 'CFR']).describe("The type of claim: Individual Forest Right (IFR) or Community Forest Right (CFR)."),
  village: z.string().describe("The village name."),
  district: z.string().describe("The district name."),
  state: z.string().describe("The state name."),
  claimArea: z.string().describe("The area of land being claimed, including units (e.g., '2.5 Hectares').").optional(),
  briefDescription: z.string().describe("A brief description of the claim or the evidence submitted.").optional(),
});
export type ExtractClaimDetailsOutput = z.infer<
  typeof ExtractClaimDetailsOutputSchema
>;

export async function extractClaimDetails(
  input: ExtractClaimDetailsInput
): Promise<ExtractClaimDetailsOutput> {
  return extractClaimDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractClaimDetailsPrompt',
  input: {schema: ExtractClaimDetailsInputSchema},
  output: {schema: ExtractClaimDetailsOutputSchema},
  model: 'googleai/gemini-1.5-pro-preview-0514',
  prompt: `You are an expert at processing Forest Rights Act (FRA) claim forms. Your task is to extract key information from the provided document using OCR and return it in a structured JSON format.

Analyze the document provided and extract the following fields:
- claimantName: The full name of the individual or community submitting the claim.
- fatherOrHusbandName: The name of the father or husband for individual claims. If not present, omit it.
- claimType: Determine if it's an "IFR" (Individual) or "CFR" (Community) claim.
- village: The name of the village.
- district: The name of the district.
- state: The name of the state.
- claimArea: The total area being claimed. Include units like Hectares or Acres if mentioned.
- briefDescription: Summarize any description or list of evidence provided in the form.

Document for analysis:
{{media url=documentDataUri}}

Return ONLY the extracted information in the specified JSON format.
`,
});

const extractClaimDetailsFlow = ai.defineFlow(
  {
    name: 'extractClaimDetailsFlow',
    inputSchema: ExtractClaimDetailsInputSchema,
    outputSchema: ExtractClaimDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
