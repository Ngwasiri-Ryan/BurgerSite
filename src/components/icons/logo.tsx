import { UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-foreground transition-colors hover:text-primary group">
      <UtensilsCrossed className="h-6 w-6 text-primary group-hover:animate-pulse" />
      <span className="font-headline text-xl font-bold">Burger Bliss</span>
    </Link>
  );
}
