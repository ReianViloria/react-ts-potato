import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';
import CustomizeDialog from './CustomizeDialog';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  const handleAddToCart = () => {
    if (product.customizable) {
      setIsCustomizeOpen(true);
    } else {
      // Add directly to cart for non-customizable items
      // This will be handled by CustomizeDialog for simplicity
      setIsCustomizeOpen(true);
    }
  };

  return (
    <>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative h-48 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
          <div className="text-6xl">🥔</div>
          {product.customizable && (
            <Badge className="absolute top-2 right-2">Customizable</Badge>
          )}
        </div>
        <CardHeader>
          <CardTitle className="text-xl">{product.name}</CardTitle>
          <CardDescription>{product.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">
              {formatPrice(product.basePrice)}
            </span>
            {product.sizes && (
              <Badge variant="outline">Multiple Sizes</Badge>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleAddToCart}>
            <Plus className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </CardFooter>
      </Card>

      <CustomizeDialog
        product={product}
        isOpen={isCustomizeOpen}
        onClose={() => setIsCustomizeOpen(false)}
      />
    </>
  );
};

export default ProductCard;
