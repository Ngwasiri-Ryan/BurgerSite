"use client";

import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { reviews } from "@/lib/data"
import { Star } from "lucide-react"

export default function CustomerReviews() {
  return (
    <section>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">What Our Customers Say</h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            We love our customers, and they love our burgers!
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-4">
                  <Card className="bg-secondary/50 border-0 h-full">
                    <CardContent className="flex flex-col items-center text-center p-6 gap-4">
                      <Image
                        src={review.image}
                        alt={`Photo of ${review.name}`}
                        data-ai-hint={review.imageHint}
                        width={80}
                        height={80}
                        className="rounded-full"
                      />
                      <div className="flex">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-accent text-accent" />)}
                      </div>
                      <p className="text-muted-foreground italic">"{review.text}"</p>
                      <cite className="font-headline font-semibold not-italic">{review.name}</cite>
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
