'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing restaurant recommendations based on user search queries and location.
 *
 * - getRestaurantRecommendations - A function that takes a search query and location as input and returns a list of restaurant recommendations.
 * - RestaurantRecommendationInput - The input type for the getRestaurantRecommendations function.
 * - RestaurantRecommendationOutput - The output type for the getRestaurantRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RestaurantRecommendationInputSchema = z.object({
  query: z.string().describe('The user search query (e.g., pizza, sushi, italian).'),
  location: z.string().describe('The user location (e.g., London, postcode).'),
});
export type RestaurantRecommendationInput = z.infer<typeof RestaurantRecommendationInputSchema>;

const RestaurantRecommendationOutputSchema = z.object({
  restaurants: z.array(
    z.object({
      name: z.string().describe('The name of the restaurant.'),
      cuisine: z.string().describe('The cuisine of the restaurant.'),
      address: z.string().describe('The address of the restaurant.'),
      rating: z.number().describe('The rating of the restaurant (e.g., 4.5).'),
      deliveryTime: z.string().describe('The estimated delivery time (e.g., 30-40 minutes).'),
    })
  ).describe('A list of recommended restaurants.'),
});
export type RestaurantRecommendationOutput = z.infer<typeof RestaurantRecommendationOutputSchema>;

export async function getRestaurantRecommendations(input: RestaurantRecommendationInput): Promise<RestaurantRecommendationOutput> {
  return restaurantRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'restaurantRecommendationPrompt',
  input: {schema: RestaurantRecommendationInputSchema},
  output: {schema: RestaurantRecommendationOutputSchema},
  prompt: `You are a restaurant recommendation expert. Given the user's search query and location, you will provide a list of restaurant recommendations.

  Query: {{{query}}}
  Location: {{{location}}}

  Please provide the recommendations in the following JSON format:
  {{$instructions restaurants}}`,
});

const restaurantRecommendationFlow = ai.defineFlow(
  {
    name: 'restaurantRecommendationFlow',
    inputSchema: RestaurantRecommendationInputSchema,
    outputSchema: RestaurantRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
