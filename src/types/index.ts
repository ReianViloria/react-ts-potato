export interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  category: 'baked-bar' | 'gourmet-fries' | 'specialty-spuds' | 'drinks-sides';
  image: string;
  customizable: boolean;
  toppings?: Topping[];
  sizes?: Size[];
}

export interface Topping {
  id: string;
  name: string;
  price: number;
}

export interface Size {
  id: string;
  name: string;
  priceModifier: number;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedToppings: Topping[];
  selectedSize?: Size;
  totalPrice: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  customerInfo: CustomerInfo;
  status: 'pending' | 'confirmed' | 'preparing' | 'delivering' | 'delivered';
  createdAt: Date;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  deliveryInstructions?: string;
}
