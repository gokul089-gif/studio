'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TicketPercent } from 'lucide-react';

export default function OffersPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col items-center text-center">
        <TicketPercent className="size-16 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl font-headline mt-4">
          Special Offers
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-muted-foreground">
          Check out the latest deals and discounts from your favorite
          restaurants.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: '50% Off Your First Pizza',
            restaurant: 'The Pizza Parlour',
            description: 'Enjoy a hefty discount on your first pizza order.',
          },
          {
            title: 'Free Delivery',
            restaurant: 'Sushi Sensation',
            description: 'Get your sushi delivered for free, on us!',
          },
          {
            title: 'Set Menu for Two',
            restaurant: 'Curry Corner',
            description: 'A special set menu for two, perfect for a night in.',
          },
          {
            title: 'BOGOF Burgers',
            restaurant: 'Burger Barn',
            description: 'Buy one get one free on all our classic burgers.',
          },
          {
            title: 'Taco Tuesday',
            restaurant: 'Taco Town',
            description: 'All tacos are just £2 every Tuesday. What a steal!',
          },
          {
            title: 'Student Discount',
            restaurant: 'All Restaurants',
            description: '15% off for students at participating restaurants.',
          },
        ].map((offer, index) => (
          <Card key={index} className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <CardHeader>
              <CardTitle>{offer.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold">{offer.restaurant}</p>
              <p className="text-muted-foreground mt-2">{offer.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
