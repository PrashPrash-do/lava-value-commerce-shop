import { useState } from 'react';
import Art from './Art';

// Free photos under the Unsplash License, loaded from Unsplash's image host.
export const photos: Record<string, [string, string]> = {
  headphones: ['photo-1547932087-59a8f2be576e', 'Petri R'],
  watch: ['photo-1715418635878-7881e87a8cce', 'Ash-Lab'],
  coffee: ['photo-1643150899069-a748f9216f99', 'Passionfruit Creative'],
  chair: ['photo-1589779256250-a8743f78f4af', 'Infralist.com'],
  webcam: ['photo-1760348213920-d2a90ed705fd', 'Bedirhan Gül'],
  power: ['photo-1760708825913-65a50b3dc39b', 'Andrey Matveev'],
};

/** A product photo. The drawing stands in if the photo cannot load. */
export default function Photo({ name, alt, width }: { name: string; alt: string; width: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <Art name={name} />;
  return <img className="photo" src={`https://images.unsplash.com/${photos[name][0]}?auto=format&fit=crop&w=${width}&q=70`} alt={alt} loading="lazy" draggable={false} onError={() => setFailed(true)} />;
}
