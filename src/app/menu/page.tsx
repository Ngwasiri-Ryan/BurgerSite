'use client'
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { menuItems } from "@/lib/data";
import type { MenuItem } from "@/lib/types";
import { Flame, Leaf, ThumbsUp, ChevronRight, Star, Zap, Clock, Minus, Plus, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const categories: MenuItem["category"][] = [
  "Burgers",
  "Sides",
  "Drinks",
  "Desserts",
  "Combos"
];

function MenuHero() {
  const [currentBurger, setCurrentBurger] = useState(0);
  const burgers = menuItems;

  return (
    <section className="w-full py-8 md:py-16 lg:py-20 bg-gradient-to-b from-amber-50 to-white relative overflow-hidden">
      {/* Orange square shape decoration */}
     <div className="hidden absolute -left-40 top-10 -bottom-40 w-[40%] h-[100%] bg-amber-400/20 z-0 rounded-tr-[6rem] lg:block" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          {/* Burger Image */}
          <div className="relative w-full max-w-xs sm:max-w-md lg:max-w-lg h-[300px] sm:h-[400px] lg:h-[500px] rounded-xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBurger}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image
                  src={burgers[currentBurger].image}
                  alt={burgers[currentBurger].name}
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Burger Details */}
          <div className="flex flex-col justify-center w-full max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBurger}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {burgers[currentBurger].isPopular && (
                      <Badge variant="destructive" className="flex items-center gap-1">
                        <Flame className="w-4 h-4" /> HOT
                      </Badge>
                    )}
                    <Badge className="bg-amber-500 hover:bg-amber-600 flex items-center gap-1">
                      <Star className="w-4 h-4 fill-white" /> Best Seller
                    </Badge>
                  </div>
                <div className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
  {burgers[currentBurger].name}
</div>
                  <p className="text-xl sm:text-2xl font-bold text-primary">
                    ${burgers[currentBurger].price.toFixed(2)}
                  </p>
                  <p className="text-gray-600 text-base sm:text-lg">
                    {burgers[currentBurger].description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {burgers[currentBurger].isVegetarian && (
                      <Badge className="bg-emerald-500 hover:bg-emerald-600 flex items-center gap-1">
                        <Leaf className="w-4 h-4" /> Vegetarian
                      </Badge>
                    )}
                    {burgers[currentBurger].isSpicy && (
                      <Badge variant="outline" className="text-red-500 border-red-300 flex items-center gap-1">
                        <Zap className="w-4 h-4" /> Spicy
                      </Badge>
                    )}
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Clock className="w-4 h-4" /> 15-20 min
                    </Badge>
                  </div>
                  <button className="mt-4 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto">
                    Add to Order
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Thumbnail Carousel */}
       {/* Thumbnail Carousel */}
<div className="mt-8 lg:mt-12 w-full flex justify-center items-center">
  <div className="flex flex-wrap justify-center items-center gap-7 w-full px-2">
    {burgers.map((burger, index) => (
      <button
        key={burger.name}
        onClick={() => setCurrentBurger(index)}
        className={`flex-shrink-0 relative h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-lg overflow-hidden transition-all duration-300 ${
          currentBurger === index
            ? 'scale-105 ring-2 ring-primary'
            : 'opacity-80 hover:opacity-100'
        }`}
      >
        <Image
          src={burger.image}
          alt={burger.name}
          fill
          className="object-contain"
          sizes="(max-width: 640px) 64px, (max-width: 768px) 80px, 96px"
        />
        {currentBurger === index && (
          <div className="absolute inset-0" />
        )}
      </button>
    ))}
  </div>
</div>


      </div>
    </section>
  );
}

const MenuItemCard = ({ item }: { item: MenuItem }) => {
    return (
        <div className="group relative bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary/20">
            {/* Hot badge */}
            {item.isPopular && (
                <div className="absolute top-4 left-4 z-10">
                    <Badge variant="destructive" className="flex items-center gap-1 font-bold animate-pulse">
                        <Flame className="w-4 h-4" /> HOT
                    </Badge>
                </div>
            )}
            {/* Vegan/Vegetarian badge */}
            {item.isVegetarian && (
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
                        src={item.image.replace("600x400", "600x600")}
                        alt={item.name}
                        data-ai-hint={item.imageHint}
                        fill
                        className="object-contain transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority
                    />
                </div>
                {/* Content */}
                <div className="flex flex-col flex-grow">
                    <div className="mb-3 flex justify-between items-start">
                        <h3 className="font-headline text-xl font-bold text-gray-900 line-clamp-2">{item.name}</h3>
                        <p className="font-headline text-2xl font-bold text-primary ml-4 whitespace-nowrap">
                            ${item.price.toFixed(2)}
                        </p>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                    <div className="mt-auto">
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-1 bg-amber-100/50 px-3 py-1 rounded-full">
                                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                                <span className="text-sm font-bold text-amber-800">{item.rating}</span>
                            </div>
                            {item.isSpicy && (
                                <Badge variant="outline" className="text-red-500 border-red-300">
                                    Spicy
                                </Badge>
                            )}
                            {item.reviews && (
                                <Badge variant="outline" className="text-red-500 border-red-300 text-[12px] justify-center flex-row items-center gap-2">
                                    <ThumbsUp className="text-red-400 w-5 h-5 "/>
                                    {item.reviews}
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

function MenuCardsSection() {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const cardColors = [
    "bg-gradient-to-br from-amber-100 to-yellow-200",
    "bg-gradient-to-br from-orange-100 to-amber-200",
    "bg-gradient-to-br from-yellow-100 to-orange-100",
    "bg-gradient-to-br from-primary/10 to-amber-100",
    "bg-gradient-to-br from-amber-200 to-yellow-100",
    "bg-gradient-to-br from-orange-200 to-yellow-200",
    // Duplicates to ensure enough colors for all items
    ...Array(12).fill([
      "bg-gradient-to-br from-amber-100 to-yellow-200",
      "bg-gradient-to-br from-orange-100 to-amber-200",
      "bg-gradient-to-br from-yellow-100 to-orange-100"
    ]).flat()
  ];

  return (
    <div className="w-screen h-[60vh] overflow-hidden">
      <div className="flex h-full w-[100%]">
        {menuItems.map((item, idx) => {
          const isExpanded = expandedIndex === idx;
          return (
            <motion.div
              key={item.name}
              layout // Enables layout animations
              onClick={() => setExpandedIndex(idx)}
              className={`h-full cursor-pointer relative ${cardColors[idx % cardColors.length]}`}
              initial={false}
              animate={{
                width: isExpanded ? "40%" : "70px",
                minWidth: isExpanded ? "300px" : "70px"
              }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 100,
                duration: 0.8
              }}
              whileHover={{
                width: !isExpanded ? "90px" : "40%"
              }}
            >
              <div className="absolute inset-0 flex p-4">
                {isExpanded ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="flex flex-col items-center justify-between w-full"
                  >
                    <div className="w-full flex justify-center items-center mb-4">
                      <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.2 }}
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={400}
                          height={400}
                          className="object-contain rounded-xl drop-shadow-lg"
                          priority={isExpanded}
                        />
                      </motion.div>
                    </div>
                    <motion.h3 
                      initial={{ y: 20 }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="font-bold text-2xl text-gray-800 mb-2 text-center drop-shadow-md"
                    >
                      {item.name}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-gray-800 text-center mb-4 max-w-md px-4 text-sm sm:text-base"
                    >
                      {item.description}
                    </motion.p>
                    <motion.div
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6 }}
                      className="flex justify-center items-center w-full mt-auto"
                    >
                      <span className="bg-white/90 text-gray-900 font-bold px-5 py-2 rounded-full text-lg shadow-md">
                        ${item.price.toFixed(2)}
                      </span>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center w-full h-full"
                  >
                    <motion.div
                      animate={{ rotate: 90 }}
                      className="whitespace-nowrap font-bold text-gray-800 text-lg transform origin-center tracking-tight"
                    >
                      {item.name}
                    </motion.div>
                    <motion.div
                      animate={{ rotate: 90 }}
                      className="absolute bottom-8 origin-left whitespace-nowrap font-bold text-gray-800 text-sm"
                    >
                      ${item.price.toFixed(2)}
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}


export default function MenuPage() {
  return (
    <div className="bg-gradient-to-b from-amber-50 to-white min-h-screen">
      {/* Hero Section */}
      <MenuHero />

      {/* Menu Categories */}
      <div className="container mx-auto px-4 md:px-6 py-12">
        <Tabs defaultValue="Burgers" className="w-full">
          <TabsList className="w-full flex mb-12 bg-transparent p-1 rounded-full border border-gray-200 shadow-inner backdrop-blur-sm">
  {categories.map((category) => (
    <TabsTrigger
      key={category}
      value={category}
      className="relative px-6 py-3 font-medium text-sm sm:text-base transition-all duration-300
        data-[state=active]:text-primary
        data-[state=inactive]:text-gray-500 hover:text-gray-800
        rounded-full group overflow-hidden"
    >
      {/* Animated background for active state */}
      <span className="absolute inset-0 -z-10 bg-gradient-to-r from-amber-100 to-primary/10 
        opacity-0 group-data-[state=active]:opacity-100 transition-opacity duration-500" />
      
      {/* Glow effect */}
      <span className="absolute inset-0 -z-20 rounded-full shadow-[0_0_12px_-3px_rgba(251,146,60,0.3)] 
        group-data-[state=active]:opacity-100 opacity-0 transition-opacity duration-300" />
      
      {/* Animated underline */}
      <span className="absolute bottom-0 left-1/2 h-0.5 w-4/5 bg-primary 
        transform -translate-x-1/2 scale-x-0 group-data-[state=active]:scale-x-100
        transition-transform duration-300 origin-center" />
      
      {category}
    </TabsTrigger>
  ))}
</TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItems
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <MenuItemCard key={item.name} item={item} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

    
    </div>
  );
}
