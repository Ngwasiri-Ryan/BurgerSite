"use client"

import Image from "next/image"
import Link from "next/link"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { menuItems } from "@/lib/data"

export default function FeaturedMenu() {
  const featuredBurgers = menuItems.filter((item) => item.category === "Burgers");

  return (
    <section>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Featured Burgers</h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Handpicked favorites, guaranteed to make you smile.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {featuredBurgers.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                    <CardHeader className="p-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        data-ai-hint={item.imageHint}
                        width={600}
                        height={400}
                        className="aspect-video w-full object-cover"
                      />
                    </CardHeader>
                    <CardContent className="p-6 flex flex-col flex-grow">
                        <div className="flex justify-between items-start">
                           <CardTitle className="font-headline text-xl mb-2">{item.name}</CardTitle>
                           <p className="text-lg font-headline font-bold text-primary">${item.price.toFixed(2)}</p>
                        </div>
                        <CardDescription className="flex-grow">{item.description}</CardDescription>
                        <Button asChild className="mt-4 w-full font-headline">
                            <Link href="/order">Order Now</Link>
                        </Button>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  )
}
