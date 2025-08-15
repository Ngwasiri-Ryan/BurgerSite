import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Plus, Minus, ShoppingBag, ChevronRight, Flame, Leaf, Beef } from 'lucide-react';
import { menuItems } from '@/lib/data';
import type { MenuItem } from '@/lib/types';

const BurgerCard = ({ burger }: { burger: MenuItem }) => {
    return (
        <div className="group relative bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-primary/20">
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
                    <Badge className="bg-emerald-500 hover:bg-emerald-600 flex items-center gap-1 font-bold">
                        <Leaf className="w-4 h-4" /> VEG
                    </Badge>
                </div>
            )}
            
            <div className="flex flex-col h-full">
                {/* Image with floating effect */}
                <div className="relative w-full h-48 mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100">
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

const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ComponentType<{ className?: string }>, title: string, description: string }) => {
    return (
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 p-3 rounded-full">
                    <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-headline font-bold text-lg text-gray-900">{title}</h3>
            </div>
            <p className="text-gray-600">{description}</p>
        </div>
    );
};

export default function Home() {
    const featuredBurgers = menuItems.filter(item => item.category === 'Burgers').slice(0, 6);
    const bestSellers = menuItems.filter(item => item.isPopular).slice(0, 3);

    return (
        <div className="flex-1 bg-gradient-to-b from-amber-50/50 to-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-900/5 to-transparent z-0"></div>
                <div className="container mx-auto py-20 md:py-32 px-4 relative z-10">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left side */}
                        <div className="space-y-6 text-center md:text-left">
                            <Badge className="text-sm py-2 px-5 font-semibold border-2 border-primary/20 text-primary bg-primary/10 animate-bounce">
                                🍔 THE TASTY BURGERS
                            </Badge>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold tracking-tight text-gray-900 leading-tight">
                                Crafted with <span className="text-primary">Passion</span>, Served with <span className="text-primary">Perfection</span>
                            </h1>
                            <p className="text-gray-600 text-lg max-w-lg mx-auto md:mx-0">
                                Experience the art of burger craftsmanship with our premium ingredients, secret sauces, and perfectly toasted buns.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <Button asChild size="lg" className="font-headline font-bold rounded-full shadow-lg hover:shadow-primary/30 transition-all hover:scale-105 gap-2">
                                    <Link href="/menu">
                                        Order Now <ChevronRight className="w-5 h-5" />
                                    </Link>
                                </Button>
                                <Button asChild size="lg" variant="outline" className="font-headline font-bold rounded-full border-2 shadow-sm hover:shadow-md transition-all hover:scale-105">
                                    <Link href="/about">Our Story</Link>
                                </Button>
                            </div>
                        </div>
                        {/* Right side */}
                        <div className="flex justify-center relative">
                            <div className="absolute -inset-20 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
                            <div className="relative w-full max-w-lg aspect-square">
                                <Image
                                    src="/images/hero-burger.png"
                                    alt="Gourmet burger with melted cheese and fresh ingredients"
                                    data-ai-hint="premium burger with transparent background"
                                    fill
                                    className="object-contain drop-shadow-2xl animate-float"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Features Section */}
            <section className="py-16 bg-white/30 backdrop-blur-sm">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Why Our Burgers Stand Out
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            We don't just make burgers - we create experiences that delight your taste buds
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <FeatureCard 
                            icon={Beef} 
                            title="Premium Ingredients" 
                            description="100% grass-fed beef, organic vegetables, and artisanal buns baked daily."
                        />
                        <FeatureCard 
                            icon={Flame} 
                            title="Perfectly Grilled" 
                            description="Each patty is cooked to perfection with our signature grilling technique."
                        />
                        <FeatureCard 
                            icon={Leaf} 
                            title="Fresh & Sustainable" 
                            description="Locally sourced ingredients with minimal environmental impact."
                        />
                    </div>
                </div>
            </section>
            
            {/* Menu Section */}
            <section className="py-20 bg-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
                        <div>
                            <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                Our Signature Burgers
                            </h2>
                            <p className="text-gray-600">
                                Handcrafted with love and the finest ingredients
                            </p>
                        </div>
                        <Button asChild variant="ghost" className="font-headline font-bold gap-2 text-primary hover:text-primary/90">
                            <Link href="/menu">
                                View Full Menu <ChevronRight className="w-4 h-4" />
                            </Link>
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredBurgers.map((burger, index) => (
                            <BurgerCard key={burger.name} burger={burger} />
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Best Sellers Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="font-headline text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Customer Favorites
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            These burgers keep our customers coming back for more
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {bestSellers.map((burger, index) => (
                            <div key={burger.name} className={index === 1 ? "relative -top-6" : ""}>
                                <BurgerCard burger={burger} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-primary to-primary/90 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6">
                        Ready to Taste the Difference?
                    </h2>
                    <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8">
                        Join thousands of satisfied customers who've experienced our premium burgers
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" variant="secondary" className="font-headline font-bold rounded-full shadow-lg hover:shadow-white/20 transition-all hover:scale-105 gap-2">
                            <Link href="/menu">
                                Order Now <ChevronRight className="w-5 h-5" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="font-headline font-bold rounded-full border-2 border-white/30 bg-transparent hover:bg-white/10 transition-all hover:scale-105">
                            <Link href="/locations">Find a Location</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}