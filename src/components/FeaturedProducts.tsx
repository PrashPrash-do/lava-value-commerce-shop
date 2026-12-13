import { useState } from 'react';
import ProductCard from './ProductCard';
import { featuredProducts } from '@/products';

interface Props { query: string; onAddToCart: (id: number) => void; }

const FeaturedProducts = ({ query, onAddToCart }: Props) => {
  const [category, setCategory] = useState('All');
  const shown = featuredProducts.filter((p) =>
    (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <section id="products" className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-6">Featured Products</h2>
        <div id="categories" className="flex flex-wrap justify-center gap-2 mb-10">
          {['All', 'Electronics', 'Home'].map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-full ${category === c ? 'bg-blue-600 text-white' : 'bg-white border text-gray-700'}`}>{c}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {shown.map((p) => <ProductCard key={p.id} product={p} onAddToCart={() => onAddToCart(p.id)} />)}
        </div>
        {!shown.length && <p className="text-center text-gray-500">No products match your search.</p>}
      </div>
    </section>
  );
};

export default FeaturedProducts;
