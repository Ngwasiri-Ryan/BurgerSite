"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { submitOrder, submitReservation } from '@/app/actions';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-headline">
      {pending ? "Submitting..." : children}
    </Button>
  );
}

const initialOrderState = { message: "", errors: {} };
function OrderForm() {
  const [state, formAction] = useFormState(submitOrder, initialOrderState);
  const { toast } = useToast();

   useEffect(() => {
    if (state?.message) {
      toast({
        title: state.errors ? "Error" : "Success!",
        description: state.message,
        variant: state.errors ? "destructive" : "default",
      });
    }
  }, [state, toast]);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="order-name">Full Name</Label>
        <Input id="order-name" name="name" />
        {state.errors?.name && <p className="text-destructive text-sm mt-1">{state.errors.name[0]}</p>}
      </div>
      <div>
        <Label htmlFor="order-phone">Phone Number</Label>
        <Input id="order-phone" name="phone" type="tel" />
        {state.errors?.phone && <p className="text-destructive text-sm mt-1">{state.errors.phone[0]}</p>}
      </div>
      <div>
        <Label htmlFor="order-details">Your Order</Label>
        <Textarea id="order-details" name="order" placeholder="e.g., 2 Classic Bliss Burgers, 1 Large Fries..." rows={5} />
         {state.errors?.order && <p className="text-destructive text-sm mt-1">{state.errors.order[0]}</p>}
      </div>
      <p className="text-sm text-muted-foreground">For pickup only. We'll call you when it's ready!</p>
      <SubmitButton>Place Order</SubmitButton>
    </form>
  );
}

const initialReservationState = { message: "", errors: {} };
function ReservationForm() {
  const [date, setDate] = useState<Date | undefined>();
  const [state, formAction] = useFormState(submitReservation, initialReservationState);
  const { toast } = useToast();

   useEffect(() => {
    if (state?.message) {
      toast({
        title: state.errors ? "Error" : "Success!",
        description: state.message,
        variant: state.errors ? "destructive" : "default",
      });
    }
  }, [state, toast]);

  return (
    <form action={formAction} className="space-y-4">
       <div>
        <Label htmlFor="res-name">Full Name</Label>
        <Input id="res-name" name="name" />
        {state.errors?.name && <p className="text-destructive text-sm mt-1">{state.errors.name[0]}</p>}
      </div>
       <div>
        <Label htmlFor="res-phone">Phone Number</Label>
        <Input id="res-phone" name="phone" type="tel" />
        {state.errors?.phone && <p className="text-destructive text-sm mt-1">{state.errors.phone[0]}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="guests">Number of Guests</Label>
           <Select name="guests">
            <SelectTrigger id="guests">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {[...Array(8)].map((_, i) => <SelectItem key={i + 1} value={`${i+1}`}>{i+1} guest{i > 0 && 's'}</SelectItem>)}
            </SelectContent>
          </Select>
          {state.errors?.guests && <p className="text-destructive text-sm mt-1">{state.errors.guests[0]}</p>}
        </div>
        <div className="space-y-1">
           <Label htmlFor="time">Time</Label>
           <Select name="time">
            <SelectTrigger id="time">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="5:00 PM">5:00 PM</SelectItem>
                <SelectItem value="6:00 PM">6:00 PM</SelectItem>
                <SelectItem value="7:00 PM">7:00 PM</SelectItem>
                <SelectItem value="8:00 PM">8:00 PM</SelectItem>
                <SelectItem value="9:00 PM">9:00 PM</SelectItem>
            </SelectContent>
          </Select>
          {state.errors?.time && <p className="text-destructive text-sm mt-1">{state.errors.time[0]}</p>}
        </div>
      </div>
      <div className="space-y-1">
        <Label>Date</Label>
        <input type="hidden" name="date" value={date?.toISOString()} />
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "PPP") : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
          </PopoverContent>
        </Popover>
         {state.errors?.date && <p className="text-destructive text-sm mt-1">{state.errors.date[0]}</p>}
      </div>
      <SubmitButton>Book a Table</SubmitButton>
    </form>
  );
}

export default function OrderTabs() {
  return (
    <Tabs defaultValue="order" className="w-full">
      <TabsList className="grid w-full grid-cols-2 font-headline">
        <TabsTrigger value="order">Order Online</TabsTrigger>
        <TabsTrigger value="reservation">Make a Reservation</TabsTrigger>
      </TabsList>
      <TabsContent value="order">
        <Card>
          <CardContent className="pt-6">
            <OrderForm />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="reservation">
        <Card>
          <CardContent className="pt-6">
            <ReservationForm />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
