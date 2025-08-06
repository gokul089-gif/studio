'use client';

import Image from 'next/image';
import {
  Bike,
  UtensilsCrossed,
  ShoppingBag,
  TicketPercent,
  Star,
  MapPin,
} from 'lucide-react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SearchForm from '@/components/search-form';
import RestaurantCard from '@/components/restaurant-card';
import type { Restaurant } from '@/lib/types';
import Autoplay from 'embla-carousel-autoplay';

const trendingRestaurants: Restaurant[] = [
  {
    name: 'The Pizza Parlour',
    cuisine: 'Italian',
    address: '123 Pizza Lane, London',
    rating: 4.5,
    deliveryTime: '25-35 min',
    hygieneRating: 5,
    imageUrl: 'https://placehold.co/400x300',
    imageHint: 'pizza slice',
  },
  {
    name: 'Sushi Sensation',
    cuisine: 'Japanese',
    address: '456 Wasabi Way, London',
    rating: 4.8,
    deliveryTime: '30-40 min',
    hygieneRating: 5,
    imageUrl: 'https://placehold.co/400x300',
    imageHint: 'sushi rolls',
  },
  {
    name: 'Curry Corner',
    cuisine: 'Indian',
    address: '789 Naan Road, London',
    rating: 4.2,
    deliveryTime: '35-45 min',
    hygieneRating: 4,
    imageUrl: 'https://placehold.co/400x300',
    imageHint: 'indian curry',
  },
  {
    name: 'Burger Barn',
    cuisine: 'American',
    address: '101 Patty Path, London',
    rating: 4.6,
    deliveryTime: '20-30 min',
    hygieneRating: 5,
    imageUrl: 'https://placehold.co/400x300',
    imageHint: 'gourmet burger',
  },
  {
    name: 'Taco Town',
    cuisine: 'Mexican',
    address: '212 Salsa Street, London',
    rating: 4.7,
    deliveryTime: '30-40 min',
    hygieneRating: 5,
    imageUrl: 'https://placehold.co/400x300',
    imageHint: 'mexican tacos',
  },
];

const categories = [
  { name: 'Delivery', icon: <Bike className="size-8" /> },
  { name: 'Dine-In', icon: <UtensilsCrossed className="size-8" /> },
  { name: 'Collection', icon: <ShoppingBag className="size-8" /> },
  { name: 'Offers', icon: <TicketPercent className="size-8" /> },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[50vh] md:h-[60vh] text-white">
        <div className="absolute inset-0 z-0">
          <Carousel
            className="w-full h-full"
            opts={{ loop: true }}
            plugins={[
              Autoplay({
                delay: 5000,
              }),
            ]}
          >
            <CarouselContent>
              <CarouselItem>
                <Image
                  src="https://placehold.co/1600x900"
                  alt="Delicious food"
                  data-ai-hint="gourmet pizza"
                  fill
                  className="object-cover"
                />
              </CarouselItem>
              <CarouselItem>
                <Image
                  src="https://placehold.co/1600x900"
                  alt="A variety of dishes"
                  data-ai-hint="sushi platter"
                  fill
                  className="object-cover"
                />
              </CarouselItem>
              <CarouselItem>
                <Image
                  src="https://placehold.co/1600x900"
                  alt="A tasty burger"
                  data-ai-hint="juicy burger"
                  fill
                  className="object-cover"
                />
              </CarouselItem>
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full gap-6 px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl font-headline">
            Discover your next favorite meal
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Search for restaurants, cuisines, or dishes in London. Let our AI
            help you find the perfect bite!
          </p>
          <SearchForm />
        </div>
      </section>

      <section
        id="categories"
        className="w-full py-12 md:py-20 bg-background"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((category, index) => (
              <Card
                key={category.name}
                className="group transform transition-transform duration-300 hover:scale-105 hover:shadow-xl animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                  <div className="p-4 rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-center font-headline">
                    {category.name}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="trending"
        className="w-full py-12 md:py-20 bg-secondary/50"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight text-center md:text-4xl font-headline mb-10">
            Trending Restaurants
          </h2>
          <div className="flex pb-4 -mx-4 overflow-x-auto">
            <div className="flex px-4 space-x-4 md:space-x-8">
              {trendingRestaurants.map((resto, index) => (
                <div key={index} className="flex-shrink-0 w-80">
                  <RestaurantCard restaurant={resto} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
