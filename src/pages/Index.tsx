import { useEffect, useState } from 'react';
import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import Navigation from '@/components/Navigation';
import CartDrawer, { Cart } from '@/components/CartDrawer';

const loadCart = (): Cart => {
  try { return JSON.parse(localStorage.getItem('lavavalue.cart') || '{}'); } catch { return {}; }
};

const Index = () => {
  const [cart, setCart] = useState<Cart>(loadCart);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  useEffect(() => { try { localStorage.setItem('lavavalue.cart', JSON.stringify(cart)); } catch { /* storage unavailable */ } }, [cart]);
  const setQty = (id: number, qty: number) => setCart((c) => ({ ...c, [id]: Math.max(0, qty) }));
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation cartItems={count} query={query} onQuery={setQuery} onCart={() => setOpen(true)} />
      <Hero />
      <FeaturedProducts query={query} onAddToCart={(id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))} />
      {open && <CartDrawer cart={cart} onChange={setQty} onClear={() => setCart({})} onClose={() => setOpen(false)} />}
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">LavaValue Shop</h3>
              <p className="text-gray-400 mb-4">
                A demo store: no real orders or payments. Your trusted destination for quality products at unbeatable prices.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#products" className="hover:text-white transition-colors">Electronics</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Fashion</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Home & Garden</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Sports</a></li>
              </ul>
            </div>
            
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 LavaValue Shop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
