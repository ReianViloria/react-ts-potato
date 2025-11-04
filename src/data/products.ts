import { Product, Topping, Size } from '../types';

// Common toppings for baked potatoes
const bakedPotatoToppings: Topping[] = [
  { id: 'sour-cream', name: 'Sour Cream', price: 0.50 },
  { id: 'butter', name: 'Butter', price: 0.25 },
  { id: 'cheddar', name: 'Cheddar Cheese', price: 1.00 },
  { id: 'bacon', name: 'Bacon Bits', price: 1.50 },
  { id: 'chives', name: 'Chives', price: 0.50 },
  { id: 'broccoli', name: 'Steamed Broccoli', price: 1.25 },
  { id: 'chili', name: 'Beef Chili', price: 2.50 },
  { id: 'nacho-cheese', name: 'Nacho Cheese Sauce', price: 1.50 },
  { id: 'jalapenos', name: 'Jalapeños', price: 0.75 },
  { id: 'salsa', name: 'Fresh Salsa', price: 1.00 },
];

// Sizes for fries
const frySizes: Size[] = [
  { id: 'regular', name: 'Regular', priceModifier: 0 },
  { id: 'large', name: 'Large', priceModifier: 2.00 },
  { id: 'family', name: 'Family Size', priceModifier: 4.00 },
];

// Dipping sauces for fries
const dippingSauces: Topping[] = [
  { id: 'ketchup', name: 'Ketchup', price: 0 },
  { id: 'mayo', name: 'Mayo', price: 0 },
  { id: 'ranch', name: 'Ranch', price: 0.50 },
  { id: 'bbq', name: 'BBQ Sauce', price: 0.50 },
  { id: 'garlic-aioli', name: 'Garlic Aioli', price: 0.75 },
  { id: 'truffle-mayo', name: 'Truffle Mayo', price: 1.50 },
];

export const products: Product[] = [
  // The Baked Bar
  {
    id: 'baked-classic-chili',
    name: 'Classic Chili Baked Potato',
    description: 'Large Russet potato topped with hearty beef chili, cheddar cheese, and sour cream',
    basePrice: 8.99,
    category: 'baked-bar',
    image: '/images/chili-potato.jpg',
    customizable: true,
    toppings: bakedPotatoToppings,
  },
  {
    id: 'baked-loaded-nacho',
    name: 'Loaded Nacho Potato',
    description: 'Fluffy baked potato with nacho cheese, jalapeños, salsa, and sour cream',
    basePrice: 8.49,
    category: 'baked-bar',
    image: '/images/nacho-potato.jpg',
    customizable: true,
    toppings: bakedPotatoToppings,
  },
  {
    id: 'baked-broccoli-cheese',
    name: 'Broccoli & Cheese Potato',
    description: 'Classic comfort - steamed broccoli and melted cheddar cheese sauce',
    basePrice: 7.99,
    category: 'baked-bar',
    image: '/images/broccoli-cheese-potato.jpg',
    customizable: true,
    toppings: bakedPotatoToppings,
  },
  {
    id: 'baked-build-your-own',
    name: 'Build Your Own Baked Potato',
    description: 'Start with a perfectly baked Russet potato and customize with your favorite toppings',
    basePrice: 5.99,
    category: 'baked-bar',
    image: '/images/plain-potato.jpg',
    customizable: true,
    toppings: bakedPotatoToppings,
  },

  // Gourmet Fries
  {
    id: 'fries-classic-salt',
    name: 'Classic Sea Salt Fries',
    description: 'Crispy, double-fried golden potatoes with sea salt',
    basePrice: 4.99,
    category: 'gourmet-fries',
    image: '/images/classic-fries.jpg',
    customizable: true,
    toppings: dippingSauces,
    sizes: frySizes,
  },
  {
    id: 'fries-truffle-parmesan',
    name: 'Truffle Parmesan Fries',
    description: 'Crispy fries tossed with truffle oil, parmesan cheese, and fresh herbs',
    basePrice: 7.99,
    category: 'gourmet-fries',
    image: '/images/truffle-fries.jpg',
    customizable: true,
    toppings: dippingSauces,
    sizes: frySizes,
  },
  {
    id: 'fries-sweet-potato',
    name: 'Sweet Potato Fries',
    description: 'Crispy sweet potato fries with a hint of cinnamon sugar',
    basePrice: 5.99,
    category: 'gourmet-fries',
    image: '/images/sweet-potato-fries.jpg',
    customizable: true,
    toppings: dippingSauces,
    sizes: frySizes,
  },
  {
    id: 'fries-loaded',
    name: 'Loaded Fries',
    description: 'Crispy fries topped with cheese sauce, bacon, and green onions',
    basePrice: 8.49,
    category: 'gourmet-fries',
    image: '/images/loaded-fries.jpg',
    customizable: true,
    toppings: dippingSauces,
    sizes: frySizes,
  },

  // Specialty Spuds
  {
    id: 'specialty-crispy-wedges',
    name: 'Crispy Potato Wedges',
    description: 'Thick-cut potato wedges, seasoned and baked until golden and crispy',
    basePrice: 6.49,
    category: 'specialty-spuds',
    image: '/images/wedges.jpg',
    customizable: true,
    toppings: dippingSauces,
  },
  {
    id: 'specialty-roast-salad',
    name: 'Warm Roasted Potato Salad',
    description: 'Herb-roasted baby potatoes with olive oil, garlic, and fresh herbs',
    basePrice: 7.99,
    category: 'specialty-spuds',
    image: '/images/potato-salad.jpg',
    customizable: false,
  },
  {
    id: 'specialty-smashed',
    name: 'Garlic Smashed Potatoes',
    description: 'Crispy smashed potatoes with garlic butter and parmesan',
    basePrice: 7.49,
    category: 'specialty-spuds',
    image: '/images/smashed-potatoes.jpg',
    customizable: false,
  },

  // Drinks & Sides
  {
    id: 'drink-water',
    name: 'Bottled Water',
    description: 'Refreshing bottled water',
    basePrice: 1.50,
    category: 'drinks-sides',
    image: '/images/water.jpg',
    customizable: false,
  },
  {
    id: 'drink-soda',
    name: 'Specialty Soda',
    description: 'Choice of craft sodas',
    basePrice: 2.99,
    category: 'drinks-sides',
    image: '/images/soda.jpg',
    customizable: false,
  },
  {
    id: 'side-cheese-sauce',
    name: 'Extra Cheese Sauce',
    description: 'Creamy cheddar cheese sauce (4oz)',
    basePrice: 2.50,
    category: 'drinks-sides',
    image: '/images/cheese-sauce.jpg',
    customizable: false,
  },
  {
    id: 'side-sour-cream',
    name: 'Extra Sour Cream',
    description: 'Premium sour cream (4oz)',
    basePrice: 1.50,
    category: 'drinks-sides',
    image: '/images/sour-cream.jpg',
    customizable: false,
  },
];

export const getCategoryName = (category: string): string => {
  const categoryNames: Record<string, string> = {
    'baked-bar': 'The Baked Bar',
    'gourmet-fries': 'Gourmet Fries',
    'specialty-spuds': 'Specialty Spuds',
    'drinks-sides': 'Drinks & Sides',
  };
  return categoryNames[category] || category;
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((product) => product.category === category);
};
