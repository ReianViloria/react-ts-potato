import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { products, getCategoryName, getProductsByCategory } from '../data/products';
import ProductCard from './ProductCard';

const MenuSection: React.FC = () => {
  const categories = ['baked-bar', 'gourmet-fries', 'specialty-spuds', 'drinks-sides'];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold text-gray-900">Our Menu</h2>
        <p className="text-lg text-gray-600">
          Freshly prepared potato dishes, delivered hot to your door
        </p>
      </div>

      <Tabs defaultValue="baked-bar" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>
              {getCategoryName(category)}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getProductsByCategory(category).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default MenuSection;
