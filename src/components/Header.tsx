import React from 'react';
import { Utensils } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Utensils className="h-8 w-8" />
            <div>
              <h1 className="text-3xl font-bold">Spudtacular</h1>
              <p className="text-sm text-amber-100">The Ultimate Potato Experience</p>
            </div>
          </div>
          <div className="hidden md:block">
            <p className="text-sm text-amber-100">
              🚚 Fast Delivery • 🥔 Fresh Daily • ⭐ Quality Guaranteed
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
