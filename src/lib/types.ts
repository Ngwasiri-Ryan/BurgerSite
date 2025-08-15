import { Key, ReactNode } from "react";

export type MenuItem = {
  specialty: any;
  id: Key | null | undefined;
  isSpicy: any;
  isVegetarian: any;
  isPopular: any;
  ingredients: any;
  reviews: ReactNode;
  originalPrice: any;
  category: 'Burgers' | 'Sides' | 'Drinks' | 'Desserts'| 'Combos';
  name: string;
  description: string;
  price: number;
  image: string;
  imageHint: string;
  rating: number;
};

export type Review = {
  name: string;
  text: string;
  image: string;
  imageHint: string;
};

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  imageHint: string;
};

export type InstagramPost = {
  id: number;
  image: string;
  alt: string;
  imageHint: string;
}
