import type { MenuItem, Review, TeamMember, InstagramPost } from './types';

export const menuItems: MenuItem[] = [
  {
    category: 'Burgers',
    name: 'Classic Bliss',
    description: '1/3 lb beef patty, cheddar, lettuce, tomato, onion, pickles, bliss sauce.',
    price: 9.99,
    image: '/images/burger_1.png',
    imageHint: 'classic cheeseburger',
    rating: 4.8,
    id: 1,
    isSpicy: 'spicy',
    isVegetarian: 'true',
    isPopular: 'true',
    ingredients: 'cheese, beef',
    reviews: '1.3k',
    originalPrice: undefined,
    specialty: undefined
  },
  {
    category: 'Burgers',
    name: 'Bacon BBQ',
    description: '1/3 lb beef patty, crispy bacon, onion rings, BBQ sauce, cheddar.',
    price: 11.99,
    image: '/images/burger_2.png',
    imageHint: 'bbq bacon burger',
    rating: 4.9,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: 'true',
    ingredients: undefined,
    reviews: '2k',
    originalPrice: 12.99,
    specialty: undefined
  },
  {
    category: 'Burgers',
    name: 'Mushroom Swiss',
    description: '1/3 lb beef patty, sautéed mushrooms, swiss cheese, garlic aioli.',
    price: 10.99,
    image: '/images/cheese_burger.png',
    imageHint: 'mushroom swiss burger',
    rating: 4.7,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: 'true',
    isPopular: 'true',
    ingredients: undefined,
    reviews: '1.4k',
    originalPrice: undefined,
    specialty: undefined
  },
  {
    category: 'Burgers',
    name: 'Veggie Bliss',
    description: 'House-made veggie patty, avocado, sprouts, tomato, lemon-dill aioli.',
    price: 9.99,
    image: '/images/burger_5.png',
    imageHint: 'veggie burger',
    rating: 4.6,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: 'true',
    ingredients: undefined,
    reviews: undefined,
    originalPrice: 10.99,
    specialty: undefined
  },
  {
    category: 'Burgers',
    name: 'Chicken Delight',
    description: 'House-made chicken patty, onions, sprouts, tomato, lettuce.',
    price: 8.99,
    image: '/images/chicken_burger.png',
    imageHint: 'chicken burger',
    rating: 4.6,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: 'true',
    ingredients: undefined,
    reviews: undefined,
    originalPrice: 10.99,
    specialty: undefined
  },
  {
    category: 'Sides',
    name: 'Classic Fries',
    description: 'Perfectly salted, crispy golden fries.',
    price: 3.49,
    image: '/images/fries.png',
    imageHint: 'french fries',
    rating: 4.5,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: undefined,
    ingredients: undefined,
    reviews: undefined,
    originalPrice: undefined,
    specialty: undefined
  },
  {
    category: 'Sides',
    name: 'Onion Rings',
    description: 'Beer-battered and fried to perfection.',
    price: 4.99,
    image: '/images/onion_rings.png',
    imageHint: 'onion rings',
    rating: 4.7,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: undefined,
    ingredients: undefined,
    reviews: undefined,
    originalPrice: undefined,
    specialty: undefined
  },
  {
    category: 'Drinks',
    name: 'Fountain Soda',
    description: 'Coke, Diet Coke, Sprite, Root Beer.',
    price: 2.49,
    image: '/images/drinks.png',
    imageHint: 'soda fountain',
    rating: 4.3,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: undefined,
    ingredients: undefined,
    reviews: undefined,
    originalPrice: undefined,
    specialty: undefined
  },
  {
    category: 'Drinks',
    name: 'Craft Milkshake',
    description: 'Vanilla, Chocolate, or Strawberry.',
    price: 5.99,
    image: '/images/milkshake.png',
    imageHint: 'milkshake',
    rating: 4.8,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: undefined,
    ingredients: undefined,
    reviews: undefined,
    originalPrice: undefined,
    specialty: undefined
  },
  {
    category: 'Desserts',
    name: 'Bliss Brownie',
    description: 'Warm chocolate brownie with a scoop of vanilla ice cream.',
    price: 6.49,
    image: '/images/brownies.png',
    imageHint: 'brownie dessert',
    rating: 4.9,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: undefined,
    ingredients: undefined,
    reviews: undefined,
    originalPrice: undefined,
    specialty: undefined
  },
  {
    category: 'Desserts',
    name: 'Strawberry Shortcake',
    description: 'Cake layered with fresh strawberries and whipped cream.',
    price: 4.99,
    image: '/images/strawberry_cake.png',
    imageHint: 'brownie dessert',
    rating: 4.9,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: undefined,
    ingredients: undefined,
    reviews: undefined,
    originalPrice: undefined,
    specialty: undefined
  },
  {
    category: 'Combos',
    name: 'Premium Combo',
    description: 'Burger, fries, and a drink of your choice.',
    price: 15.99,
    image: '/images/combo_1.png',
    imageHint: 'brownie dessert',
    rating: 4.9,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: 'popular',
    ingredients: undefined,
    reviews: undefined,
    originalPrice: undefined,
    specialty: undefined
  },
   {
    category: 'Combos',
    name: 'Blissful Combo',
    description: 'Two burger, a bag of fries, and a drink of your choice.',
    price: 18.99,
    image: '/images/combo_2.png',
    imageHint: 'blissful combo',
    rating: 4.9,
    id: undefined,
    isSpicy: undefined,
    isVegetarian: undefined,
    isPopular: 'true',
    ingredients: undefined,
    reviews: 5.0,
    originalPrice: undefined,
    specialty: undefined
  }
];

export const reviews: Review[] = [
  {
    name: 'Sarah L.',
    text: "The Classic Bliss burger is my go-to! It's consistently delicious and the service is always friendly. 5 stars!",
    image: 'https://placehold.co/100x100.png',
    imageHint: 'happy customer'
  },
  {
    name: 'Mike D.',
    text: "Best burger joint in town, period. The Bacon BBQ is a masterpiece. You have to try their onion rings too!",
    image: 'https://placehold.co/100x100.png',
    imageHint: 'smiling person'
  },
  {
    name: 'Jessica P.',
    text: "I'm a vegetarian and the Veggie Bliss is incredible. So much flavor! The craft milkshakes are also a must-have.",
    image: 'https://placehold.co/100x100.png',
    imageHint: 'woman portrait'
  },
  {
    name: 'David Chen',
    text: "A fantastic spot for a quick, high-quality meal. Everything is always fresh and the staff makes you feel welcome.",
    image: 'https://placehold.co/100x100.png',
    imageHint: 'man portrait'
  }
];

export const teamMembers: TeamMember[] = [
  {
    name: 'John Bliss',
    role: 'Founder & Head Chef',
    image: '/images/man_1.jpg',
    imageHint: 'chef portrait'
  },
  {
    name: 'Maria Garcia',
    role: 'General Manager',
    image: '/images/woman_1.jpg',
    imageHint: 'manager woman'
  },
  {
    name: 'Kevin Smith',
    role: 'Sous Chef',
    image: '/images/man_2.jpg',
    imageHint: 'kitchen staff'
  },
  {
    name: 'Emily Rose',
    role: 'Customer Happiness Lead',
    image: '/images/woman_2.jpg',
    imageHint: 'friendly server'
  }
];

export const instagramPosts: InstagramPost[] = [
    {
        id: 1,
        image: 'https://placehold.co/400x400.png',
        alt: 'A close up of a burger',
        imageHint: 'burger closeup'
    },
    {
        id: 2,
        image: 'https://placehold.co/400x400.png',
        alt: 'Customers enjoying their meal',
        imageHint: 'restaurant interior'
    },
    {
        id: 3,
        image: 'https://placehold.co/400x400.png',
        alt: 'Fresh ingredients on a table',
        imageHint: 'fresh vegetables'
    },
    {
        id: 4,
        image: 'https://placehold.co/400x400.png',
        alt: 'Our team working in the kitchen',
        imageHint: 'kitchen action'
    }
];
