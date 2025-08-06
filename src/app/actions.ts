'use server';

import { getRestaurantRecommendations } from '@/ai/flows/restaurant-recommendation';
import type { RestaurantRecommendationOutput } from '@/ai/flows/restaurant-recommendation';

export type SearchFormState = {
  recommendations: RestaurantRecommendationOutput['restaurants'] | null;
  error?: string;
  query?: string;
  location?: string;
};

export async function findRestaurantsAction(
  prevState: SearchFormState,
  formData: FormData
): Promise<SearchFormState> {
  const query = formData.get('query') as string;
  const location = formData.get('location') as string;

  if (!query || !location) {
    return {
      recommendations: null,
      error: 'Please provide both a food/cuisine and a location.',
      query,
      location,
    };
  }

  try {
    const result = await getRestaurantRecommendations({ query, location });
    if (!result.restaurants || result.restaurants.length === 0) {
      return {
        recommendations: [],
        error: 'No recommendations found for your search.',
        query,
        location,
      };
    }
    return {
      recommendations: result.restaurants,
      query,
      location,
    };
  } catch (e) {
    console.error(e);
    return {
      recommendations: null,
      error: 'Sorry, we hit a snag while searching. Please try again.',
      query,
      location,
    };
  }
}
