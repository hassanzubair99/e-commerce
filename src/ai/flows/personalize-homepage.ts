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
  output: {schema: PersonalizeHomepageOutputSchema},
  prompt: `You are an expert e-commerce product recommendation system. Given a user's ID and their browsing history,
you will provide a list of product IDs that the user might be interested in.

User ID: {{{userId}}}
Browsing History: {{#each browsingHistory}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Based on this information, recommend a list of product IDs. Your response must be a JSON object with a single key "recommendedProductIds" which is an array of strings. For example: {"recommendedProductIds": ["1", "2", "3"]}. If no relevant recommendations can be made, you MUST return an empty array for "recommendedProductIds".`,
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
      const output = llmResponse.output;
      
      // Ensure we always return a valid output, even if the model response is empty or malformed.
      if (output && Array.isArray(output.recommendedProductIds)) {
        return output;
      }
    } catch (e) {
      // Log the error for debugging, but don't let it crash the flow.
      console.error("Error in personalizeHomepageFlow:", e);
    }

    // If anything goes wrong, return an empty list of recommendations.
    return { recommendedProductIds: [] };
  }
);
