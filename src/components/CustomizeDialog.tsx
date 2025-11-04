import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Product, Topping, Size } from '../types';
import { formatPrice } from '../lib/utils';
import { useCartStore } from '../store/cartStore';

interface CustomizeDialogProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const CustomizeDialog: React.FC<CustomizeDialogProps> = ({ product, isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([]);
  const [selectedSize, setSelectedSize] = useState<Size | undefined>(
    product.sizes ? product.sizes[0] : undefined
  );
  const addItem = useCartStore((state) => state.addItem);

  const handleToppingToggle = (topping: Topping) => {
    setSelectedToppings((prev) =>
      prev.find((t) => t.id === topping.id)
        ? prev.filter((t) => t.id !== topping.id)
        : [...prev, topping]
    );
  };

  const calculateTotal = () => {
    let total = product.basePrice;
    if (selectedSize) {
      total += selectedSize.priceModifier;
    }
    selectedToppings.forEach((topping) => {
      total += topping.price;
    });
    return total * quantity;
  };

  const handleAddToCart = () => {
    addItem(product, quantity, selectedToppings, selectedSize);
    onClose();
    // Reset state
    setQuantity(1);
    setSelectedToppings([]);
    setSelectedSize(product.sizes ? product.sizes[0] : undefined);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>{product.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Select Size</h3>
              <div className="grid grid-cols-3 gap-2">
                {product.sizes.map((size) => (
                  <Button
                    key={size.id}
                    variant={selectedSize?.id === size.id ? 'default' : 'outline'}
                    onClick={() => setSelectedSize(size)}
                    className="flex flex-col h-auto py-3"
                  >
                    <span>{size.name}</span>
                    {size.priceModifier > 0 && (
                      <span className="text-xs">+{formatPrice(size.priceModifier)}</span>
                    )}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Toppings Selection */}
          {product.toppings && product.toppings.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">
                {product.category === 'gourmet-fries' ? 'Add Dipping Sauces' : 'Add Toppings'}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {product.toppings.map((topping) => {
                  const isSelected = selectedToppings.find((t) => t.id === topping.id);
                  return (
                    <Button
                      key={topping.id}
                      variant={isSelected ? 'default' : 'outline'}
                      onClick={() => handleToppingToggle(topping)}
                      className="justify-between h-auto py-3"
                    >
                      <span>{topping.name}</span>
                      <Badge variant={isSelected ? 'secondary' : 'outline'} className="ml-2">
                        {topping.price === 0 ? 'Free' : formatPrice(topping.price)}
                      </Badge>
                    </Button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity Selection */}
          <div>
            <h3 className="font-semibold mb-3">Quantity</h3>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <div className="flex-1 text-left">
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-2xl font-bold">{formatPrice(calculateTotal())}</p>
          </div>
          <Button onClick={handleAddToCart} size="lg" className="w-full sm:w-auto">
            Add to Cart
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CustomizeDialog;
