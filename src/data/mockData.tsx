import React from 'react';
import { Pizza, Utensils, Coffee, Soup, IceCream, Sandwich, Flame } from 'lucide-react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isSeasonal?: boolean;
  isPopular?: boolean;
  isVegan?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  priceRange: string;
  image: string;
  category: string;
  description: string;
  menu: MenuItem[];
}

export interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export const CATEGORIES: Category[] = [
  { id: 'pizza', name: 'Pizza', icon: <Pizza size={24} /> },
  { id: 'burgers', name: 'Burgers', icon: <Utensils size={24} /> },
  { id: 'biryani', name: 'Biryani', icon: <Utensils size={24} /> },
  { id: 'chinese', name: 'Chinese', icon: <Soup size={24} /> },
  { id: 'desserts', name: 'Desserts', icon: <IceCream size={24} /> },
  { id: 'rolls', name: 'Rolls', icon: <Sandwich size={24} /> },
  { id: 'spicy', name: 'Spicy', icon: <Flame size={24} /> },
  { id: 'coffee', name: 'Coffee', icon: <Coffee size={24} /> },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Spice Symphony',
    rating: 4.8,
    deliveryTime: '25-35 min',
    deliveryFee: 0,
    priceRange: '₹₹₹',
    category: 'North Indian',
    description: 'Authentic North Indian flavors forged in tradition. Discover our curated selection of tandoori delights.',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800',
    menu: [
      {
        id: 'm1',
        name: 'Butter Chicken',
        description: 'Tender chicken pieces in a rich, creamy tomato gravy with a touch of butter.',
        price: 450,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800',
        category: 'Main Course'
      },
      {
        id: 'm2',
        name: 'Paneer Tikka',
        description: 'Cottage cheese cubes marinated in spices and grilled to perfection.',
        price: 320,
        image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=800',
        category: 'Starters'
      },
      {
        id: 'm3',
        name: 'Dal Makhani',
        description: 'Slow-cooked black lentils with cream and butter.',
        price: 280,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800',
        category: 'Main Course'
      },
      {
        id: 'm10',
        name: 'Spicy Chicken Wings',
        description: 'Crispy wings tossed in a fiery ghost pepper sauce.',
        price: 240,
        image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800',
        category: 'Spicy'
      }
    ]
  },
  {
    id: '2',
    name: "The Biryani House",
    rating: 4.6,
    deliveryTime: '30-45 min',
    deliveryFee: 40,
    priceRange: '₹₹',
    category: 'Hyderabadi',
    description: 'The finest Hyderabadi Dum Biryani in town, made with long-grain basmati rice and secret spices.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=800',
    menu: [
      {
        id: 'm4',
        name: 'Chicken Dum Biryani',
        description: 'Fragrant basmati rice layered with marinated chicken and cooked on dum.',
        price: 380,
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=800',
        category: 'Biryani'
      },
      {
        id: 'm11',
        name: 'Mutton Biryani',
        description: 'Succulent mutton pieces cooked with aromatic basmati rice.',
        price: 480,
        image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=800',
        category: 'Biryani'
      }
    ]
  },
  {
    id: '3',
    name: "Pizza Paradise",
    rating: 4.4,
    deliveryTime: '20-30 min',
    deliveryFee: 20,
    priceRange: '₹₹',
    category: 'Italian',
    description: 'Wood-fired pizzas with fresh ingredients and artisanal toppings.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    menu: [
      {
        id: 'm5',
        name: 'Margherita Pizza',
        description: 'Classic tomato sauce, fresh mozzarella, and basil.',
        price: 299,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&q=80&w=800',
        category: 'Pizza'
      },
      {
        id: 'm12',
        name: 'Pepperoni Feast',
        description: 'Loaded with spicy pepperoni and extra mozzarella.',
        price: 449,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800',
        category: 'Pizza'
      }
    ]
  },
  {
    id: '4',
    name: "Wok & Roll",
    rating: 4.2,
    deliveryTime: '35-50 min',
    deliveryFee: 30,
    priceRange: '₹₹',
    category: 'Chinese',
    description: 'Authentic street-style Chinese food with a modern twist.',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=800',
    menu: [
      {
        id: 'm6',
        name: 'Hakka Noodles',
        description: 'Stir-fried noodles with crunchy vegetables and soy sauce.',
        price: 180,
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=800',
        category: 'Main Course'
      },
      {
        id: 'm13',
        name: 'Manchurian Dry',
        description: 'Deep-fried vegetable balls in a tangy and spicy sauce.',
        price: 220,
        image: 'https://images.unsplash.com/photo-1512058560366-cd2427ff1141?auto=format&fit=crop&q=80&w=800',
        category: 'Chinese'
      }
    ]
  },
  {
    id: '5',
    name: "Burger King",
    rating: 4.3,
    deliveryTime: '15-25 min',
    deliveryFee: 10,
    priceRange: '₹',
    category: 'Fast Food',
    description: 'The original home of the Whopper.',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=800',
    menu: [
      {
        id: 'm7',
        name: 'Classic Whopper',
        description: 'Flame-grilled beef patty with fresh lettuce, tomato, and mayo.',
        price: 199,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
        category: 'Burgers'
      },
      {
        id: 'm14',
        name: 'Crispy Chicken Burger',
        description: 'Breaded chicken fillet with a spicy kick.',
        price: 149,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
        category: 'Burgers'
      }
    ]
  },
  {
    id: '6',
    name: "Sweet Cravings",
    rating: 4.9,
    deliveryTime: '10-20 min',
    deliveryFee: 0,
    priceRange: '₹₹',
    category: 'Desserts',
    description: 'Handcrafted desserts that will melt your heart.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800',
    menu: [
      {
        id: 'm8',
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a gooey molten center.',
        price: 150,
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800',
        category: 'Desserts'
      },
      {
        id: 'm15',
        name: 'Red Velvet Cupcake',
        description: 'Classic red velvet with cream cheese frosting.',
        price: 80,
        image: 'https://images.unsplash.com/photo-1614707267537-b85aba00c4b7?auto=format&fit=crop&q=80&w=800',
        category: 'Desserts'
      }
    ]
  },
  {
    id: '7',
    name: "Rolls Mania",
    rating: 4.1,
    deliveryTime: '15-30 min',
    deliveryFee: 20,
    priceRange: '₹',
    category: 'Fast Food',
    description: 'The best kathi rolls in the city.',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800',
    menu: [
      {
        id: 'm9',
        name: 'Paneer Kathi Roll',
        description: 'Spiced paneer wrapped in a soft paratha.',
        price: 120,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800',
        category: 'Rolls'
      },
      {
        id: 'm16',
        name: 'Chicken Tikka Roll',
        description: 'Grilled chicken tikka with onions and mint chutney.',
        price: 150,
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800',
        category: 'Rolls'
      }
    ]
  },
  {
    id: '8',
    name: "Brew & Bean",
    rating: 4.7,
    deliveryTime: '10-15 min',
    deliveryFee: 15,
    priceRange: '₹₹',
    category: 'Beverages',
    description: 'Freshly brewed coffee and artisanal teas.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800',
    menu: [
      {
        id: 'm17',
        name: 'Cappuccino',
        description: 'Rich espresso with steamed milk and foam.',
        price: 180,
        image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=800',
        category: 'Coffee'
      },
      {
        id: 'm18',
        name: 'Iced Americano',
        description: 'Smooth espresso over ice.',
        price: 150,
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800',
        category: 'Coffee'
      }
    ]
  }
];

export const FEATURED_ITEMS: MenuItem[] = [
  {
    id: 'f1',
    name: 'Royal Thali',
    description: 'A complete meal with 2 curries, dal, rice, roti, and a sweet dish.',
    price: 550,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800',
    category: 'Special',
    isSeasonal: true
  },
  {
    id: 'f2',
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato mash, served with sambar and chutney.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800',
    category: 'South Indian',
    isPopular: true
  }
];
