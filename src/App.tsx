import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { useCartStore } from './store/cartStore';
import Header from './components/Header';
import MenuSection from './components/MenuSection';
import Cart from './components/Cart';
import CheckoutDialog from './components/CheckoutDialog';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const itemCount = useCartStore((state) => state.getItemCount());

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      <Header />
      
      {/* Floating Cart Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <Button
          size="lg"
          className="rounded-full shadow-lg hover:shadow-xl transition-shadow"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          Cart
          {itemCount > 0 && (
            <Badge className="ml-2 bg-white text-primary hover:bg-white">
              {itemCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <MenuSection />
      </main>

      {/* Cart Sidebar */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />

      {/* Checkout Dialog */}
      <CheckoutDialog
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}

export default App;
