"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitContactForm } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  message: "",
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full font-headline">
      {pending ? "Sending..." : "Send Message"}
    </Button>
  );
}

export default function ContactForm() {
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: "Success!",
        description: state.message,
      });
    } else if (state.message && state.errors) {
        toast({
            title: "Error",
            description: state.message,
            variant: "destructive",
        })
    }
  }, [state, toast]);


  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Input name="name" placeholder="Your Name" aria-label="Your Name" />
        {state.errors?.name && <p className="text-destructive text-sm mt-1">{state.errors.name[0]}</p>}
      </div>
      <div>
        <Input name="email" type="email" placeholder="Your Email" aria-label="Your Email" />
        {state.errors?.email && <p className="text-destructive text-sm mt-1">{state.errors.email[0]}</p>}
      </div>
      <div>
        <Textarea name="message" placeholder="Your Message" rows={5} aria-label="Your Message" />
        {state.errors?.message && <p className="text-destructive text-sm mt-1">{state.errors.message[0]}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
