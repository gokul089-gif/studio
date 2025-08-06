'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { Logo } from './icons';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-bold inline-block text-lg font-headline">
            London Grub Hub
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
            <Button variant="link" asChild>
              <Link href="/#categories">Categories</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/#trending">Trending</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/offers">Offers</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
