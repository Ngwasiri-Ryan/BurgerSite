import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { Logo } from '@/components/icons/logo';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Your destination for handcrafted burgers and good times.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-headline font-semibold">Quick Links</h4>
            <ul className="space-y-1">
              <li><Link href="/menu" className="text-sm hover:text-primary transition-colors">Menu</Link></li>
              <li><Link href="/about" className="text-sm hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/order" className="text-sm hover:text-primary transition-colors">Order Online</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-headline font-semibold">Contact Us</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>123 Burger Lane, Foodie City, 12345</li>
              <li>Email: <a href="mailto:hello@burgerbliss.com" className="hover:text-primary transition-colors">hello@burgerbliss.com</a></li>
              <li>Phone: <a href="tel:+1234567890" className="hover:text-primary transition-colors">(123) 456-7890</a></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-headline font-semibold">Follow Us</h4>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Instagram">
                <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Burger Bliss. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
