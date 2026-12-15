import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Ring from './Ring';
import { glide } from './glide';
import Photo, { photos } from './Photo';
import { products, inr, FREE_SHIPPING, type Product } from './data';
import { useReveal } from './useReveal';

type Cart = Record<number, number>;
const load = <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem(k)!) ?? d; } catch { return d; } };
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } };
const cats = ['All', 'Audio', 'Wearables', 'Home', 'Desk', 'Saved'];

export default function App() {
  const [cart, setCart] = useState<Cart>(() => load('lv.cart', {}));
  const [saved, setSaved] = useState<number[]>(() => load('lv.saved', []));
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [open, setOpen] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const bag = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  useEffect(() => save('lv.cart', cart), [cart]);
  useEffect(() => save('lv.saved', saved), [saved]);
  useEffect(() => { const d = drawer.current!; if (open && !d.open) d.showModal(); else if (!open && d.open) d.close(); }, [open]);

  const shown = products
    .filter((p) => (cat === 'All' || (cat === 'Saved' ? saved.includes(p.id) : p.category === cat)) && p.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : a.id - b.id);
  useReveal(shown.map((p) => p.id).join());

  const lines = products.filter((p) => cart[p.id]);
  const count = lines.reduce((n, p) => n + cart[p.id], 0);
  const total = lines.reduce((n, p) => n + p.price * cart[p.id], 0);
  const qty = (id: number, q: number) => setCart((c) => { const n = { ...c, [id]: q }; if (q < 1) delete n[id]; return n; });

  const add = (p: Product, from: HTMLElement) => {
    setOrdered(false); qty(p.id, (cart[p.id] || 0) + 1);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = from.getBoundingClientRect(), b = bag.current!.getBoundingClientRect();
    const dot = document.body.appendChild(Object.assign(document.createElement('i'), { className: 'fly' }));
    dot.style.left = a.x + a.width / 2 + 'px'; dot.style.top = a.y + 'px';
    dot.animate([{ transform: 'none' }, { transform: `translate(${b.x - a.x - a.width / 2}px,${b.y - a.y}px) scale(.4)` }],
      { duration: 650, easing: 'cubic-bezier(.3,-.4,.6,1)' }).onfinish = () => { dot.remove(); bag.current!.animate([{ scale: '1' }, { scale: '1.25' }, { scale: '1' }], 300); };
  };

  return (
    <>
      <header className="bar">
        <a href="#top" className="logo">LavaValue</a>
        <input type="search" aria-label="Search products" placeholder="Search products" value={query} onChange={(e) => { setQuery(e.target.value); document.getElementById('shop')!.scrollIntoView(); }} />
        <button ref={bag} className="bag" onClick={() => setOpen(true)}>Cart <b>{count}</b></button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="lamp" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <span key={i} />)}</div>
          <h1>Good things, red-hot prices.</h1>
          <p>Six everyday picks for your desk, ears and kitchen.</p>
          <a className="btn" href="#shop">Browse the shop</a>
          <small>Demo store. No real orders or payments.</small>
          <Ring />
        </section>

        <div className="marquee" aria-hidden="true"><div>{[0, 1].map((k) => <span key={k}>Free delivery over {inr(FREE_SHIPPING)} <i>●</i> Save items for later <i>●</i> Your cart stays put <i>●</i> </span>)}</div></div>

        <section id="shop" className="shop">
          <h2 data-reveal>Shop everything</h2>
          <div className="tools">
            <div role="group" aria-label="Category">{cats.map((c) => <button key={c} aria-pressed={cat === c} onClick={() => glide(() => flushSync(() => setCat(c)))}>{c}{c === 'Saved' && saved.length ? ` (${saved.length})` : ''}</button>)}</div>
            <select aria-label="Sort" value={sort} onChange={(e) => { const v = e.target.value; glide(() => flushSync(() => setSort(v))); }}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
          </div>
          <div className={`grid${cat === 'All' && !query && sort === 'featured' ? ' bento' : ''}`}>
            {shown.map((p, i) => (
              <article key={p.id} data-reveal style={{ viewTransitionName: `p${p.id}`, '--tone': p.tone, transitionDelay: `${(i % 3) * 90}ms` } as React.CSSProperties}
                onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.y) / r.height - .5) * -7}deg`); e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.x) / r.width - .5) * 7}deg`); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.x}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.y}px`); }}
                onPointerLeave={(e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); }}>
                <div className="stage">
                  <Photo name={p.art} alt={p.name} width={900} />
                  <button className="heart" aria-pressed={saved.includes(p.id)} aria-label={`Save ${p.name}`} onClick={() => setSaved((s) => s.includes(p.id) ? s.filter((x) => x !== p.id) : [...s, p.id])}>♥</button>
                  <span className="off">{Math.round((1 - p.price / p.was) * 100)}% off</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <div className="buy"><strong>{inr(p.price)}</strong><s>{inr(p.was)}</s><button className="btn" onClick={(e) => add(p, e.currentTarget)}>Add to cart</button></div>
              </article>
            ))}
          </div>
          {!shown.length && <p className="empty">{cat === 'Saved' ? 'Tap the heart on a product to save it here.' : 'Nothing matches that. Try a shorter word.'}</p>}
        </section>
      </main>
      <footer>LavaValue is a portfolio demo built by Prashanth Gowda S.<small>Photos from Unsplash by {Object.values(photos).map((p) => p[1]).join(', ')}. They illustrate the kind of product, not an exact model.</small></footer>

      <dialog ref={drawer} aria-label="Your cart" onClose={() => setOpen(false)} onClick={(e) => e.target === drawer.current && setOpen(false)}>
        <div className="panel">
          <div className="row"><h2>Your cart</h2><button onClick={() => setOpen(false)}>Close</button></div>
          {ordered && <div className="done"><span>✓</span><p>Demo order placed. Nothing was charged or shipped.</p></div>}
          {!ordered && !lines.length && <p>Your cart is empty. Add something from the shop.</p>}
          {lines.map((p) => (
            <div className="row line" key={p.id}>
              <span>{p.name}<small>{inr(p.price)}</small></span>
              <span className="step"><button aria-label={`One fewer ${p.name}`} onClick={() => qty(p.id, cart[p.id] - 1)}>−</button>{cart[p.id]}<button aria-label={`One more ${p.name}`} onClick={() => qty(p.id, cart[p.id] + 1)}>+</button></span>
            </div>
          ))}
          {lines.length > 0 && <>
            <p>{total >= FREE_SHIPPING ? 'You have free delivery.' : `Add ${inr(FREE_SHIPPING - total)} more for free delivery.`}</p>
            <div className="meter"><i style={{ width: `${Math.min(100, total / FREE_SHIPPING * 100)}%` }} /></div>
            <div className="row"><strong>Total {inr(total)}</strong><button className="btn" onClick={() => { setCart({}); setOrdered(true); }}>Place demo order</button></div>
          </>}
        </div>
      </dialog>
    </>
  );
}
