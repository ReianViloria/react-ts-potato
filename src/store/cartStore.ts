import { create } from 'zustand';
import { CartItem, Product, Topping, Size } from '../types';

interface CartStore {
  items: CartItem[];
  addItem: (
    product: Product,
    quantity: number,
    selectedToppings: Topping[],
    selectedSize?: Size
  ) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

const calculateItemPrice = (
  product: Product,
  selectedToppings: Topping[],
  selectedSize?: Size
): number => {
  let price = product.basePrice;
  
  if (selectedSize) {
    price += selectedSize.priceModifier;
  }
  
  selectedToppings.forEach((topping) => {
    price += topping.price;
  });
  
  return price;
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (product, quantity, selectedToppings, selectedSize) => {
    const itemPrice = calculateItemPrice(product, selectedToppings, selectedSize);
    const totalPrice = itemPrice * quantity;

    const newItem: CartItem = {
      id: `${product.id}-${Date.now()}`,
      product,
      quantity,
      selectedToppings,
      selectedSize,
      totalPrice,
    };

    set((state) => ({
      items: [...state.items, newItem],
    }));
  },

  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id);
      return;
    }

    set((state) => ({
      items: state.items.map((item) => {
        if (item.id === id) {
          const itemPrice = calculateItemPrice(
            item.product,
            item.selectedToppings,
            item.selectedSize
          );
          return {
            ...item,
            quantity,
            totalPrice: itemPrice * quantity,
          };
        }
        return item;
      }),
    }));
  },

  clearCart: () => {
    set({ items: [] });
  },

  getTotal: () => {
    return get().items.reduce((total, item) => total + item.totalPrice, 0);
  },

  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
}));
