import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { featuredProducts } from '@/products';

export type Cart = Record<number, number>;
interface Props { cart: Cart; onChange: (id: number, qty: number) => void; onClear: () => void; onClose: () => void; }

const CartDrawer = ({ cart, onChange, onClear, onClose }: Props) => {
  const [ordered, setOrdered] = useState(false);
  const lines = featuredProducts.filter((p) => cart[p.id] > 0);
  const total = lines.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  return (
    <div className="fixed inset-0 z-[60] bg-black/50" onClick={onClose}>
      <aside className="ml-auto h-full w-full max-w-sm overflow-y-auto bg-white p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Your cart</h2>
          <button aria-label="Close cart" onClick={onClose}><X /></button>
        </div>
        {ordered && <p className="rounded bg-green-100 p-3 text-green-800">Demo order placed. Nothing was charged or shipped.</p>}
        {!ordered && !lines.length && <p className="text-gray-500">Your cart is empty.</p>}
        {lines.map((p) => (
          <div key={p.id} className="flex items-center gap-3 border-b py-3">
            <span className="flex-1">{p.name}<br /><small className="text-gray-500">${p.price}</small></span>
            <button aria-label={`Fewer ${p.name}`} className="px-2 border rounded" onClick={() => onChange(p.id, cart[p.id] - 1)}>-</button>
            <span>{cart[p.id]}</span>
            <button aria-label={`More ${p.name}`} className="px-2 border rounded" onClick={() => onChange(p.id, cart[p.id] + 1)}>+</button>
          </div>
        ))}
        {lines.length > 0 && (
          <>
            <p className="my-4 text-lg font-bold">Total: ${total.toFixed(2)}</p>
            <Button className="w-full" onClick={() => { onClear(); setOrdered(true); }}>Place demo order</Button>
          </>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
