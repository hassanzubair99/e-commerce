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
    .describe('An array of product IDs representing the user\'s browsing history.'),
});
export type PersonalizeHomepageInput = z.infer<typeof PersonalizeHomepageInputSchema>;

/**
 * Output schema for the personalizeHomepage flow.
 */
const PersonalizeHomepageOutputSchema = z.object({
  recommendedProductIds: z
    .array(z.string())
    .describe('An array of product IDs recommended for the user.'),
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
Browsing History: {{#each browsingHistory}}{{{this}}}, {{/each}}

Based on this information, recommend a list of product IDs.  Respond ONLY with a list of product IDs.  Do not include
any other text.  The product ID list should be comma-separated.`,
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
    const {output} = await prompt(input);
    // Split the comma-separated list of product IDs into an array
    const recommendedProductIds = output!.recommendedProductIds;
    return {recommendedProductIds};
  }
);
