export interface Product { id: number; name: string; price: number; was: number; category: 'Audio' | 'Wearables' | 'Home' | 'Desk'; art: string; tone: string; blurb: string; }
export const products: Product[] = [
  { id: 1, name: 'Wireless headphones', price: 2499, was: 3499, category: 'Audio', art: 'headphones', tone: '#ffd9cf', blurb: 'Over-ear, padded, 30-hour battery.' },
  { id: 2, name: 'Fitness watch', price: 3999, was: 4999, category: 'Wearables', art: 'watch', tone: '#ded3ff', blurb: 'Steps, heart rate and sleep tracking.' },
  { id: 3, name: 'Drip coffee maker', price: 3299, was: 4299, category: 'Home', art: 'coffee', tone: '#ffe8b0', blurb: 'Six cups, keeps warm, easy to rinse.' },
  { id: 4, name: 'Office chair', price: 6999, was: 8999, category: 'Desk', art: 'chair', tone: '#cdeee4', blurb: 'Mesh back with height adjustment.' },
  { id: 5, name: 'Streaming webcam', price: 2799, was: 3699, category: 'Desk', art: 'webcam', tone: '#cfe2ff', blurb: 'Sharp video with a built-in microphone.' },
  { id: 6, name: 'Power bank', price: 1199, was: 1799, category: 'Wearables', art: 'power', tone: '#ffd6ea', blurb: '10,000 mAh, charges two devices.' },
];
export const FREE_SHIPPING = 4999;
export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
