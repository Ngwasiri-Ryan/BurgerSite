"use client"

import { useState, useEffect, AwaitedReactNode, JSXElementConstructor, Key, ReactElement, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingBag, ChevronRight, Heart, ArrowLeft, ArrowRight, Minus, Flame, Leaf, Plus, ThumbsUp } from 'lucide-react';
import { menuItems } from '@/lib/data';
import type { MenuItem } from '@/lib/types';


const BurgerCard = ({ burger }: { burger: MenuItem }) => {
    return (
        <div className="group relative bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary/20">
            {/* Hot badge */}
            {burger.isPopular && (
                <div className="absolute top-4 left-4 z-10">
                    <Badge variant="destructive" className="flex items-center gap-1 font-bold animate-pulse">
                        <Flame className="w-4 h-4" /> HOT
                    </Badge>
                </div>
            )}
            
            {/* Vegan/Vegetarian badge */}
            {burger.isVegetarian && (
                <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-emerald-500 hover:bg-emerald-600 flex items-center gap-1 font-bold mt-11">
                        <Leaf className="w-4 h-4" /> VEG
                    </Badge>
                </div>
            )}
            
            <div className="flex flex-row h-full ">
                {/* Image with floating effect */}
                <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-br h-[180px]">
                    <Image
                        src={burger.image.replace("600x400", "600x600")}
                        alt={burger.name}
                        data-ai-hint={burger.imageHint}
                        fill
                        className="object-contain transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority
                    />
                </div>
                
                {/* Content */}
                <div className="flex flex-col flex-grow">
                    <div className="mb-3 flex justify-between items-start">
                        <h3 className="font-headline text-xl font-bold text-gray-900 line-clamp-2">{burger.name}</h3>
                        <p className="font-headline text-2xl font-bold text-primary ml-4 whitespace-nowrap">
                            ${burger.price.toFixed(2)}
                        </p>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{burger.description}</p>
                    
                    <div className="mt-auto">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-1 bg-amber-100/50 px-3 py-1 rounded-full">
                                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                                <span className="text-sm font-bold text-amber-800">{burger.rating}</span>
                            </div>
                            
                            {burger.isSpicy && (
                                <Badge variant="outline" className="text-red-500 border-red-300">
                                    Spicy
                                </Badge>
                            )}

                             {burger.reviews && (
                                <Badge variant="outline" className="text-red-500 border-red-300 text-[12px] justify-center flex-row items-center gap-2">
                                    <ThumbsUp className="text-red-400 w-5 h-5 "/>
                                   {burger.reviews} 
                                </Badge>
                            )}
                        </div>
                        
                        {/* Interactive buttons */}
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1 border border-gray-200 flex-grow">
                                <button className="bg-white rounded-full p-2 hover:bg-gray-200 shadow-sm transition-colors">
                                    <Minus className="w-4 h-4 text-gray-700" />
                                </button>
                                <span className="font-medium text-gray-900 mx-1">1</span>
                                <button className="bg-white rounded-full p-2 hover:bg-gray-200 shadow-sm transition-colors">
                                    <Plus className="w-4 h-4 text-gray-700" />
                                </button>
                            </div>
                            <button className="bg-primary hover:bg-primary/90 text-white rounded-full p-3 shadow-lg transition-all hover:shadow-primary/30 hover:scale-105">
                                <ShoppingBag className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

function DeliverySection() {
  return (
  <section className="w-full flex flex-col md:flex-row items-center justify-center gap-[10rem] py-12 px-0 sm:px-6 lg:px-8  ">
  {/* Left: Delivery Image - Made bigger */}
  <div className="flex-shrink-0">
    <Image
      src="/images/deliver.png"
      alt="Fast Delivery"
      width={600}  // Increased from 500
      height={600} // Increased from 500
     
      priority
    />
  </div>
  {/* Right: Text */}
  <div className="max-w-lg text-center md:text-left">
    <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-4">
      Fast & Fresh Delivery
    </h2>
    <p className="text-lg text-muted-foreground mb-6">
      Enjoy your favorite burgers delivered hot and fresh to your doorstep in under 30 minutes. Order now and taste the speed!
    </p>
    <button className="bg-primary text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-primary/90 transition">
      Order Delivery
    </button>
  </div>
</section>
  );
}

const HeroSection = () => {
  return (
  <section className="container mx-auto py-1 md:py-12 px-4 overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>
      
      <div className="grid md:grid-cols-2 gap-2 items-center">
        {/* Left side */}
        <div className="space-y-6 text-center md:text-left animate-fade-in-up">
          <Badge className="text-sm py-1.5 px-4 font-semibold border-2 border-accent/50 text-accent-foreground bg-accent/20 hover:bg-accent/30 transition-colors">
            THE TASTY BURGERS
          </Badge>
          <h1 className="text-[40px] md:text-7xl font-headline font-extrabold tracking-tight text-foreground">
            SAVORY &<br className="hidden md:block" /> DELICIOUS
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto md:mx-0">
            Indulge in our masterfully crafted burgers, made from the freshest ingredients for a truly unforgettable culinary experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="font-headline font-bold rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95">
              <Link href="/menu" className="flex items-center gap-1">
                Explore Now <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-headline font-bold rounded-full border-2 shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95">
              <Link href="/about" className="flex items-center gap-1">
                Learn More <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
            <div className="text-center">
              <p className="font-headline text-3xl font-bold text-primary">50+</p>
              <p className="text-sm text-muted-foreground">Burger Varieties</p>
            </div>
            <div className="text-center">
              <p className="font-headline text-3xl font-bold text-primary">10K+</p>
              <p className="text-sm text-muted-foreground">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="font-headline text-3xl font-bold text-primary">15+</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
          </div>
        </div>
        
        {/* Right side */}
        <div className="flex justify-center relative">
          <div className="absolute -inset-10 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse-slow" />
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/10 rounded-full -z-10 group-hover:bg-primary/20 transition-all duration-500" />
            <Image
              src="/images/hero.png"
              alt="A delicious gourmet burger with a transparent background"
              data-ai-hint="burger png transparent"
              width={1000} 
              height={1100} 
              className="object-contain drop-shadow-2xl animate-float-slow"
              priority
            />
          </div>
        </div>
      </div>
       
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 justify-items-center py-8">
  {menuItems.slice(0, 3).map((item) => (
    <BurgerCard key={item.id} burger={item} />
  ))}
</div>

<div className=" justify-items-center py-8">
   <DeliverySection />
</div>


    </section>
  );
};



export default function Home() {
  return (
    <div className="flex-1 bg-gradient-to-b from-secondary/10 to-white">
      <HeroSection />
    </div>
  );
}