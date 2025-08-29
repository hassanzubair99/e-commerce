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

const prompt = ai.definePrompt({
  name: 'personalizeHomepagePrompt',
  input: {schema: PersonalizeHomepageInputSchema},
  // By removing the output schema here, we get a raw text response, which is more robust.
  prompt: `Based on this browsing history (product IDs: {{#each browsingHistory}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}), recommend 4 product IDs from the following list of available products.

Available Product IDs:
{{#each allProductIds}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Return a comma-separated list of the recommended product IDs and nothing else. For example: esc-1,fsa-5,esc-10,fsa-2`,
});

/**
 * Genkit flow for generating personalized homepage product recommendations.
 */
const personalizeHomepageFlow = ai.defineFlow(
  {
    name: 'personalizeHomepageFlow',
    inputSchema: PersonalizeHomepageInputSchema,
    outputSchema: PersonalizeHomepageOutputSchema,
  },
  async input => {
    try {
      const llmResponse = await prompt(input);
      const textResponse = llmResponse.text; // Get the raw text response
      
      if (textResponse) {
        // Parse the comma-separated string into an array of IDs.
        const recommendedProductIds = textResponse.split(',').map(id => id.trim()).filter(id => id);
        
        // Filter to ensure only valid product IDs are returned.
        const validRecommendedIds = recommendedProductIds.filter(id => input.allProductIds.includes(id));
        
        return { recommendedProductIds: validRecommendedIds };
      }
    } catch (e) {
      console.error("Error in personalizeHomepageFlow:", e);
    }
    
    // If anything goes wrong, return an empty list.
    return { recommendedProductIds: [] };
  }
);
