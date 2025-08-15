import OrderTabs from "@/components/order-tabs";

export default function OrderPage() {
  return (
    <>
      <section className="bg-secondary">
        <div className="container mx-auto px-4 md:px-6 py-12 text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">Order & Reservations</h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Get your Burger Bliss fix. Order for pickup or book a table to dine with us.
          </p>
        </div>
      </section>
      <section className="pt-0">
        <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-2xl mx-auto">
                <OrderTabs />
            </div>
        </div>
      </section>
    </>
  );
}
