import Image from 'next/image';
import { Star, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Restaurant } from '@/lib/types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const hygieneRatingColor =
    restaurant.hygieneRating && restaurant.hygieneRating >= 4
      ? 'bg-green-500'
      : restaurant.hygieneRating === 3
      ? 'bg-yellow-500'
      : 'bg-red-500';

  return (
    <Card className="overflow-hidden transition-all duration-300 ease-in-out transform border-2 border-transparent group hover:shadow-2xl hover:-translate-y-2 hover:border-primary">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={restaurant.imageUrl || "https://placehold.co/400x300"}
            alt={`Photo of ${restaurant.name}`}
            data-ai-hint={restaurant.imageHint}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <Badge className="absolute top-2 right-2 bg-black/70 text-white border-transparent">
            {restaurant.deliveryTime}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <CardTitle className="text-xl font-bold font-headline">{restaurant.name}</CardTitle>
          <Badge variant="secondary" className="flex-shrink-0">{restaurant.cuisine}</Badge>
        </div>
        
        <CardDescription className="text-sm text-muted-foreground mb-4">{restaurant.address}</CardDescription>
        
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-1 font-semibold text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span>{restaurant.rating.toFixed(1)}</span>
          </div>
          {restaurant.hygieneRating && (
            <div className="flex items-center gap-1">
              <ShieldCheck className={`w-4 h-4 text-white fill-current ${hygieneRatingColor} rounded-full p-0.5`} />
              <span className="font-medium">Hygiene: {restaurant.hygieneRating}/5</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
