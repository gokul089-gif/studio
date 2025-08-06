'use client';

import { useEffect } from 'react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Search, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { findRestaurantsAction, type SearchFormState } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import RestaurantCard from '@/components/restaurant-card';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Searching...
        </>
      ) : (
        <>
          <Search className="mr-2 h-4 w-4" />
          Find Food
        </>
      )}
    </Button>
  );
}

export default function SearchForm() {
  const initialState: SearchFormState = { recommendations: null };
  const [state, formAction] = useActionState(findRestaurantsAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Search Error',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <div className="w-full max-w-4xl">
      <Card className="w-full p-4 bg-background/20 backdrop-blur-sm border-white/20">
        <form
          action={formAction}
          className="flex flex-col md:flex-row items-center gap-4"
        >
          <div className="w-full">
            <Input
              type="text"
              name="query"
              placeholder="Pizza, sushi, burgers..."
              className="h-12 text-lg text-foreground"
              defaultValue={state.query}
              required
            />
          </div>
          <div className="w-full">
            <Input
              type="text"
              name="location"
              placeholder="Enter a London postcode or area"
              className="h-12 text-lg text-foreground"
              defaultValue={state.location || 'London'}
              required
            />
          </div>
          <SubmitButton />
        </form>
      </Card>
      
      {state.recommendations && (
        <div className="mt-12">
          <h2 className="text-3xl font-bold tracking-tight text-center font-headline mb-8">
            {state.recommendations.length > 0 ? "Here are our top picks for you!" : "No results found"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {state.recommendations.map((resto, index) => (
              <RestaurantCard key={index} restaurant={resto} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
