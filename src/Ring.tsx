import { useRef } from 'react';
import Photo from './Photo';
import { products, inr } from './data';

/** An endless 3D carousel. Drag it, or let it turn on its own. */
export default function Ring() {
  const spin = useRef<HTMLDivElement>(null);
  const drag = useRef({ x: 0, turn: 0, on: false });
  return (
    <div className="ring" aria-hidden="true"
      onPointerDown={(e) => { drag.current.on = true; drag.current.x = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { const d = drag.current; if (!d.on) return; d.turn += (e.clientX - d.x) * .5; d.x = e.clientX; spin.current!.style.rotate = `y ${d.turn}deg`; }}
      onPointerUp={() => (drag.current.on = false)}>
      <div ref={spin} className="turn">
        <div className="auto">
          {products.map((p, i) => (
            <figure key={p.id} style={{ '--i': i, '--tone': p.tone } as React.CSSProperties}><Photo name={p.art} alt="" width={400} /><figcaption>{inr(p.price)}</figcaption></figure>
          ))}
        </div>
      </div>
    </div>
  );
}
