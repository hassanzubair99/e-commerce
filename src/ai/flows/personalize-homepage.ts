'use server';
/**
 * @fileOverview A flow for personalizing the homepage product recommendations.
 *
 * - personalizeHomepage - A function that returns a list of recommended product IDs.
 * - PersonalizeHomepageInput - The input type for the personalizeHomepage function.
 * - PersonalizeHomepageOutput - The return type for the personalizeHomepage function.
 */

import {z} from 'zod';
import {ai} from '@/ai/genkit';
import {Product} from '@/lib/types';

const PersonalizeHomepageInputSchema = z.object({
  browsingHistory: z
    .array(z.string())
    .describe('A list of product titles the user has recently viewed.'),
  allProductIds: z
    .array(z.string())
    .describe('A list of all possible product IDs to choose from.'),
});
export type PersonalizeHomepageInput = z.infer<
  typeof PersonalizeHomepageInputSchema
>;

const PersonalizeHomepageOutputSchema = z.object({
  recommendedProductIds: z
    .array(z.string())
    .describe('A list of recommended product IDs.'),
});
export type PersonalizeHomepageOutput = z.infer<
  typeof PersonalizeHomepageOutputSchema
>;

/**
 * An AI flow that personalizes the homepage based on user browsing history.
 * This function is designed to be highly resilient and will not throw errors.
 * If the AI fails or returns invalid data, it will return an empty list.
 */
export async function personalizeHomepage(
  input: PersonalizeHomepageInput
): Promise<PersonalizeHomepageOutput> {
  // Guard against empty inputs to prevent calling the AI unnecessarily.
  if (!input.browsingHistory || input.browsingHistory.length === 0) {
    return {recommendedProductIds: []};
  }

  try {
    const llmResponse = await ai.generate({
      model: 'googleai/gemini-1.5-flash-preview',
      prompt: `You are an expert e-commerce merchandiser. Your task is to recommend products to a user based on their browsing history.

      User's recent browsing history (product titles):
      ${input.browsingHistory.join(', ')}

      Based on this history, recommend 4 product IDs from the following list of available products.
      Return ONLY a comma-separated list of the 4 chosen product IDs, and nothing else.

      Available Product IDs:
      ${input.allProductIds.join(', ')}`,
      config: {
        // Apply the most permissive safety settings to avoid silent failures.
        safetySettings: [
          {category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE'},
          {category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE'},
          {category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE'},
          {category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE'},
        ],
      },
    });

    const recommendationText = llmResponse.text;

    // Validate the AI's output rigorously.
    if (typeof recommendationText !== 'string' || recommendationText.trim() === '') {
      console.log('AI returned an invalid or empty response.');
      return {recommendedProductIds: []};
    }

    const recommendedIds = recommendationText
      .split(',')
      .map(id => id.trim())
      .filter(id => input.allProductIds.includes(id)); // Ensure all recommended IDs are valid.

    return {recommendedProductIds: recommendedIds};
  } catch (e) {
    // This catch is a final safety net in case the ai.generate() call itself fails.
    console.error('A critical error occurred in personalizeHomepage:', e);
    return {recommendedProductIds: []}; // Return empty list on any failure.
  }
}