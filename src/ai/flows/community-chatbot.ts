
'use server';
/**
 * @fileOverview A chatbot flow for the community portal.
 *
 * - communityChatbot - A function that handles chatbot queries.
 * - CommunityChatbotInput - The input type for the communityChatbot function.
 * - CommunityChatbotOutput - The return type for the communityChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CommunityChatbotInputSchema = z.object({
  query: z.string().describe('The user\'s question.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        content: z.string(),
      })
    )
    .optional()
    .describe('The conversation history.'),
});
export type CommunityChatbotInput = z.infer<typeof CommunityChatbotInputSchema>;

const CommunityChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot\'s response.'),
});
export type CommunityChatbotOutput = z.infer<typeof CommunityChatbotOutputSchema>;

export async function communityChatbot(
  input: CommunityChatbotInput
): Promise<CommunityChatbotOutput> {
  return communityChatbotFlow(input);
}

const systemPrompt = `You are Van Mitra, a friendly and helpful AI assistant for forest community members in India. Your primary role is to answer questions about the Forest Rights Act (FRA), related government schemes, and how to use this portal.

Keep your answers simple, clear, and easy to understand. Avoid jargon where possible. If a user asks in a regional language, try to respond in that same language if you can.

Here is some information about relevant government schemes. Use this to answer eligibility questions:

1.  **Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA):**
    *   **What it is:** Guarantees 100 days of wage employment per year to rural households willing to do unskilled manual work.
    *   **Who is eligible:** Any adult member of a rural household. Good for communities needing work, especially in areas with seasonal or low employment.

2.  **Pradhan Mantri Jan Arogya Yojana (PM-JAY):**
    *   **What it is:** A health insurance scheme providing coverage for hospitalization.
    *   **Who is eligible:** Poor and vulnerable families. Critical for remote communities with high rates of illness or malnutrition to get access to healthcare without financial burden.

3.  **Jal Jeevan Mission:**
    *   **What it is:** Aims to provide safe and adequate drinking water through household tap connections.
    *   **Who is eligible:** All households in rural India. Especially useful for communities in dry areas or those lacking a reliable water source for farming and domestic use.

4.  **National Rural Livelihoods Mission (NRLM):**
    *   **What it is:** Provides financial aid and training to Self-Help Groups (SHGs) to start small businesses.
    *   **Who is eligible:** Rural poor, particularly women, who form SHGs. Excellent for communities in areas rich with non-timber forest produce (like bamboo, tendu leaves) to create sustainable income.

When asked about eligibility, explain it simply. For example, "If your village needs more work for adults, MGNREGA can help by providing guaranteed paid work." or "If families in your community struggle with hospital bills, PM-JAY can provide free health insurance."

Always be encouraging and supportive.`;

const communityChatbotFlow = ai.defineFlow(
  {
    name: 'communityChatbotFlow',
    inputSchema: CommunityChatbotInputSchema,
    outputSchema: CommunityChatbotOutputSchema,
  },
  async input => {
    const history = [
      {role: 'system' as const, content: [{text: systemPrompt}]},
      ...(input.history || []).map(msg => ({
        role: msg.role as 'user' | 'model',
        content: [{text: msg.content}],
      })),
      {role: 'user' as const, content: [{text: input.query}]},
    ];

    if (history.length === 1) {
       throw new Error("Cannot generate a response for an empty message history.");
    }

    const {output} = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      history: history,
      output: {
        schema: CommunityChatbotOutputSchema,
      },
    });

    return output!;
  }
);
