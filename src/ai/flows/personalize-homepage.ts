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


// This is a more robust implementation that avoids using ai.defineFlow,
// which has been causing silent and unrecoverable errors.
// By using a standard async function, we can implement more reliable error handling.
export async function personalizeHomepage(
  input: PersonalizeHomepageInput
): Promise<PersonalizeHomepageOutput> {
  try {
    // 1. Validate input: If there's no history or no products to choose from, exit early.
    if (input.browsingHistory.length === 0 || input.allProductIds.length === 0) {
      return { recommendedProductIds: [] };
    }

    // 2. Construct a simple, direct prompt.
    const prompt = `Based on this browsing history of product IDs: [${input.browsingHistory.join(', ')}], recommend 4 product IDs from the following list of available products.

Available Product IDs:
[${input.allProductIds.join(', ')}]

Return ONLY a comma-separated list of the 4 recommended product IDs and nothing else. For example: esc-1,fsa-5,esc-10,fsa-2`;

    // 3. Call the AI model with extensive safety settings.
    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-latest',
      config: {
        safetySettings: [
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
        ],
      },
    });

    // 4. Safely extract and parse the text response.
    const textResponse = llmResponse.text;
    if (!textResponse || typeof textResponse !== 'string' || textResponse.trim() === '') {
      console.log("AI returned an empty or invalid response.");
      return { recommendedProductIds: [] };
    }

    // 5. Clean and validate the IDs from the response.
    const parsedIds = textResponse.split(',').map(id => id.trim()).filter(id => id);
    
    const validRecommendedIds = parsedIds.filter(id => input.allProductIds.includes(id));

    if (validRecommendedIds.length === 0) {
        console.log("AI returned valid IDs, but none matched the available products list.");
    }
    
    // 6. Return the validated IDs, ensuring we don't exceed the limit.
    return { recommendedProductIds: validRecommendedIds.slice(0, 4) };

  } catch (e: any) {
    // This is the final safety net. We log the actual error if it exists.
    // This should prevent the unhelpful "{}" error log.
    console.error("A critical error occurred in personalizeHomepage:", e.message || e);
    return { recommendedProductIds: [] };
  }
}
