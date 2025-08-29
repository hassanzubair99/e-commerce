'use server';

/**
 * @fileOverview Personalized homepage product recommendations.
 *
 * This file defines a Genkit flow that provides product recommendations tailored to
 * a user's browsing history and preferences. The flow takes user ID and browsing history as input
 * and returns a list of recommended product IDs.
 *
 * @exports personalizeHomepage - The main function to trigger the personalized homepage flow.
 * @exports PersonalizeHomepageInput - The input type for the personalizeHomepage function.
 * @exports PersonalizeHomepageOutput - The output type for the personalizeHomepage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the personalizeHomepage flow.
 */
const PersonalizeHomepageInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  browsingHistory: z
    .array(z.string())
    .describe("An array of product IDs representing the user's browsing history."),
  allProductIds: z
    .array(z.string())
    .describe('An array of all available product IDs for the AI to choose from.'),
});
export type PersonalizeHomepageInput = z.infer<typeof PersonalizeHomepageInputSchema>;

/**
 * Output schema for the personalizeHomepage flow.
 */
const PersonalizeHomepageOutputSchema = z.object({
  recommendedProductIds: z
    .array(z.string())
    .describe('An array of product IDs recommended for the user. This can be an empty array if no recommendations are found.'),
});
export type PersonalizeHomepageOutput = z.infer<typeof PersonalizeHomepageOutputSchema>;

/**
 * Main function to trigger the personalized homepage flow.
 * @param input - The input data for personalization.
 * @returns A promise that resolves to the personalized homepage output.
 */
export async function personalizeHomepage(input: PersonalizeHomepageInput): Promise<PersonalizeHomepageOutput> {
  return personalizeHomepageFlow(input);
}


/**
 * Genkit flow for generating personalized homepage product recommendations.
 * This version is designed for maximum stability by requesting raw text and parsing it manually.
 */
const personalizeHomepageFlow = ai.defineFlow(
  {
    name: 'personalizeHomepageFlow',
    inputSchema: PersonalizeHomepageInputSchema,
    outputSchema: PersonalizeHomepageOutputSchema,
  },
  async (input) => {
    try {
      // If there's no browsing history, we can't make a recommendation.
      if (input.browsingHistory.length === 0) {
        return { recommendedProductIds: [] };
      }

      // Construct a simple, direct prompt.
      const prompt = `Based on this browsing history of product IDs: [${input.browsingHistory.join(', ')}], recommend 4 product IDs from the following list of available products.

Available Product IDs:
[${input.allProductIds.join(', ')}]

Return ONLY a comma-separated list of the 4 recommended product IDs and nothing else. For example: esc-1,fsa-5,esc-10,fsa-2`;

      // Use the core generate function for a raw text response.
      const llmResponse = await ai.generate({
        prompt: prompt,
        model: 'googleai/gemini-1.5-flash-latest',
        config: {
          // Loosen safety settings to reduce chances of blocking.
          // This is a common cause for unexpected/empty errors in Genkit flows.
          safetySettings: [
              {
                  category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
                  threshold: 'BLOCK_NONE',
              },
              {
                  category: 'HARM_CATEGORY_HARASSMENT',
                  threshold: 'BLOCK_NONE',
              },
               {
                  category: 'HARM_CATEGORY_HATE_SPEECH',
                  threshold: 'BLOCK_NONE',
              },
               {
                  category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
                  threshold: 'BLOCK_NONE',
              },
          ]
        }
      });

      const textResponse = llmResponse.text;
      
      // Guard against empty or invalid responses from the AI.
      if (!textResponse || typeof textResponse !== 'string') {
        console.error("Invalid AI response: not a string or empty.", textResponse);
        return { recommendedProductIds: [] };
      }
      
      // Parse the comma-separated string into an array of IDs.
      const parsedIds = textResponse.split(',').map(id => id.trim()).filter(id => id);

      // Filter to ensure only valid product IDs from the master list are returned.
      // This is a critical validation step.
      const validRecommendedIds = parsedIds.filter(id => input.allProductIds.includes(id));

      return { recommendedProductIds: validRecommendedIds.slice(0, 4) }; // Ensure we only return up to 4.

    } catch (e) {
      // This catch is a final safety net in case the ai.generate() call itself fails.
      console.error("A critical error occurred in personalizeHomepageFlow:", e);
      return { recommendedProductIds: [] }; // Return empty list on any failure.
    }
  }
);
