import React from 'react';
import type { Product, Ingredient } from './types';
import { LeafIcon, HeartIcon, UsersIcon } from './components/Icons';

export const NAV_LINKS = [
  { name: 'Home', page: 'home' },
  { name: 'Our Mission', page: 'story' },
  { name: 'Our Bars', page: 'products' },
  { name: 'Build a Bar', page: 'builder' },
];

export const CORE_VALUES = [
    {
      icon: React.createElement(LeafIcon, { className: "w-10 h-10 mx-auto text-primary-gold" }),
      title: 'Nutrient-Rich',
      description: 'Every bar is packed with essential proteins, vitamins, and minerals for healthy growth.'
    },
    {
      icon: React.createElement(HeartIcon, { className: "w-10 h-10 mx-auto text-primary-gold" }),
      title: 'Child-Friendly',
      description: 'We focus on creating appealing tastes and textures that children will love to eat.'
    },
    {
      icon: React.createElement(UsersIcon, { className: "w-10 h-10 mx-auto text-primary-gold" }),
      title: 'Affordable & Accessible',
      description: 'Our mission is to ensure every child has access to good nutrition, regardless of income.'
    }
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: 1,
    name: 'Daily Essential Bar',
    price: 'PKR 20',
    description: 'An affordable, nutrient-dense solution for daily consumption. This bar provides essential vitamins and protein to support healthy growth and keep energy levels high throughout the day. It is designed to be within reach of all families.',
    features: ['Highly Affordable', 'Packed with Essential Nutrients', 'Supports Healthy Growth', 'Great Taste for Kids'],
    image: 'https://images.unsplash.com/photo-1558329223-ca409a486255?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Breakfast Power Bar',
    price: 'PKR 60',
    description: 'A complete 300-calorie breakfast substitute for busy mornings. This bar ensures children start their day with a balanced meal, providing sustained energy and a full profile of proteins, healthy fats, and minerals to improve dietary intake.',
    features: ['300-Calorie Meal Replacement', 'Sustained Energy Release', 'Rich in Protein & Healthy Fats', 'Perfect for a Busy Start'],
    image: 'https://images.unsplash.com/photo-1627859231936-a15b508f7b5a?q=80&w=800&auto=format&fit=crop',
  },
];

export const INGREDIENTS_DATA: Ingredient[] = [
    {
        id: 1, name: 'Peanuts', image: 'https://images.unsplash.com/photo-1608935933399-49c8c9966113?q=80&w=200&auto=format&fit=crop', pricePerGram: 0.80,
        nutrition: { protein: 26, carbs: 16, fats: 49, vitamins: 'E, B3, B6', minerals: 'Magnesium', calories: 567 }
    },
    {
        id: 2, name: 'Walnuts', image: 'https://images.unsplash.com/photo-1607579122535-cfc122025348?q=80&w=200&auto=format&fit=crop', pricePerGram: 2.80,
        nutrition: { protein: 15, carbs: 14, fats: 65, vitamins: 'B6', minerals: 'Copper', calories: 654 }
    },
    {
        id: 3, name: 'Oats', image: 'https://images.unsplash.com/photo-1532588114972-7f2a4a7589d8?q=80&w=200&auto=format&fit=crop', pricePerGram: 0.40,
        nutrition: { protein: 17, carbs: 66, fats: 7, vitamins: 'B1, B5', minerals: 'Manganese', calories: 389 }
    },
    {
        id: 4, name: 'Dextrose', image: 'https://images.unsplash.com/photo-1627592233029-7c87c05005e8?q=80&w=200&auto=format&fit=crop', pricePerGram: 0.20,
        nutrition: { protein: 0, carbs: 100, fats: 0, vitamins: 'N/A', minerals: 'N/A', calories: 367 }
    },
    {
        id: 5, name: 'Watermelon Seeds', image: 'https://images.unsplash.com/photo-1604599507694-3f83713a116e?q=80&w=200&auto=format&fit=crop', pricePerGram: 1.20,
        nutrition: { protein: 28, carbs: 15, fats: 47, vitamins: 'B', minerals: 'Magnesium', calories: 557 }
    },
    {
        id: 6, name: 'Flax Seeds', image: 'https://images.unsplash.com/photo-1554063133-7285c5b0b3ea?q=80&w=200&auto=format&fit=crop', pricePerGram: 0.55,
        nutrition: { protein: 18, carbs: 29, fats: 42, vitamins: 'B1', minerals: 'Magnesium', calories: 534 }
    },
    {
        id: 7, name: 'Chia Seeds', image: 'https://images.unsplash.com/photo-1541744687062-811c34a2aaa4?q=80&w=200&auto=format&fit=crop', pricePerGram: 1.50,
        nutrition: { protein: 17, carbs: 42, fats: 31, vitamins: 'N/A', minerals: 'Calcium, Iron', calories: 486 }
    },
    {
        id: 8, name: 'Pumpkin Seeds', image: 'https://images.unsplash.com/photo-1508424757105-b6d5ad9329d0?q=80&w=200&auto=format&fit=crop', pricePerGram: 1.60,
        nutrition: { protein: 30, carbs: 11, fats: 49, vitamins: 'K', minerals: 'Zinc', calories: 559 }
    },
    {
        id: 9, name: 'Dry Dates', image: 'https://images.unsplash.com/photo-1615485925894-39a17a5b3a39?q=80&w=200&auto=format&fit=crop', pricePerGram: 0.40,
        nutrition: { protein: 2.5, carbs: 75, fats: 0.4, vitamins: 'B6', minerals: 'Potassium', calories: 282 }
    },
    {
        id: 10, name: 'Sesame Seeds', image: 'https://images.unsplash.com/photo-1589164504130-a88a83495b54?q=80&w=200&auto=format&fit=crop', pricePerGram: 0.55,
        nutrition: { protein: 18, carbs: 23, fats: 50, vitamins: 'B1, B6', minerals: 'Calcium, Iron', calories: 573 }
    },
];