import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { teamMembers } from '@/lib/data';

export default function AboutPage() {
  return (
    <>
      <section className="bg-secondary">
        <div className="container mx-auto px-4 md:px-6 py-12 text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">About Burger Bliss</h1>
          <p className="mx-auto max-w-[800px] text-muted-foreground md:text-xl mt-4">
            More than just a restaurant, we're a family of food lovers dedicated to the art of the perfect burger.
          </p>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-headline font-bold tracking-tight">Our Story</h2>
              <p className="mt-4 text-muted-foreground">
                Burger Bliss was born from a simple idea: a burger shouldn't just be a quick meal, it should be an experience. Our founder, John Bliss, spent years perfecting his craft, sourcing the freshest local ingredients, and developing unique flavor combinations. In 2015, he opened the first Burger Bliss, a small spot with a big heart, and it quickly became a local favorite.
              </p>
              <p className="mt-4 text-muted-foreground">
                Today, we've grown, but our core values remain the same. We believe in quality, community, and the simple joy of a truly great burger. Every patty is handcrafted, every sauce is made in-house, and every customer is treated like family.
              </p>
            </div>
            <div>
              <Image
                src="/images/restaurant.jpg"
                alt="The interior of the Burger Bliss restaurant"
                data-ai-hint="restaurant interior"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-headline font-bold tracking-tight">Meet the Team</h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg mt-4">
            The passionate people behind your favorite burgers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center border-0 shadow-none bg-transparent">
                <CardContent className="p-4">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    data-ai-hint={member.imageHint}
                    width={200}
                    height={200}
                    className="rounded-full mx-auto mb-4 shadow-md h-[200px] w-[200px] object-cover"
                  />
                  <h3 className="font-headline text-lg font-semibold">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
