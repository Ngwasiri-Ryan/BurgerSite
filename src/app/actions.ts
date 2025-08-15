"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

const orderSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  order: z.string().min(10, "Order details must be at least 10 characters."),
});

const reservationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  guests: z.string().min(1, "Please select the number of guests."),
  date: z.date({ required_error: "Please select a date." }),
  time: z.string().min(1, "Please select a time."),
});


export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below.",
    };
  }
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return { message: "Thank you for your message! We'll get back to you soon.", errors: {} };
}


export async function submitOrder(prevState: any, formData: FormData) {
  const validatedFields = orderSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    order: formData.get("order"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below.",
    };
  }

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { message: "Your order has been received! It will be ready for pickup in 20 minutes.", errors: {} };
}


export async function submitReservation(prevState: any, formData: FormData) {
  const validatedFields = reservationSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    guests: formData.get("guests"),
    date: new Date(formData.get("date") as string),
    time: formData.get("time"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below.",
    };
  }

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { message: "Your reservation is confirmed! We look forward to seeing you.", errors: {} };
}
