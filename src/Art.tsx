const ink = '#1b1035', hot = '#ff4d2e', sun = '#ffb100', white = '#fff';
const shapes: Record<string, JSX.Element> = {
  headphones: <><path d="M35 105V85a65 65 0 0 1 130 0v20" fill="none" stroke={ink} strokeWidth="11" strokeLinecap="round" /><rect x="22" y="95" width="36" height="58" rx="17" fill={hot} /><rect x="142" y="95" width="36" height="58" rx="17" fill={hot} /></>,
  watch: <><rect x="72" y="18" width="56" height="164" rx="20" fill={ink} /><rect x="55" y="55" width="90" height="90" rx="28" fill={white} stroke={ink} strokeWidth="9" /><path className="draw" d="M67 104h18l9-18 13 35 9-17h18" fill="none" stroke={hot} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></>,
  coffee: <><rect x="48" y="28" width="104" height="30" rx="10" fill={ink} /><rect x="120" y="50" width="32" height="112" fill={ink} /><rect x="40" y="158" width="122" height="18" rx="9" fill={ink} /><path d="M56 92h58v46a20 20 0 0 1-20 20H76a20 20 0 0 1-20-20z" fill={white} stroke={ink} strokeWidth="7" /><path d="M60 118h50v20a16 16 0 0 1-16 16H76a16 16 0 0 1-16-16z" fill={hot} /><path className="steam" d="M75 82c-8-9 8-12 0-22M97 82c-8-9 8-12 0-22" fill="none" stroke={hot} strokeWidth="5" strokeLinecap="round" /></>,
  chair: <><rect x="62" y="20" width="76" height="86" rx="28" fill={hot} /><rect x="48" y="112" width="104" height="22" rx="11" fill={ink} /><path d="M100 134v30M62 178l38-16 38 16" fill="none" stroke={ink} strokeWidth="10" strokeLinecap="round" /></>,
  webcam: <><circle cx="100" cy="88" r="58" fill={ink} /><circle cx="100" cy="88" r="34" fill={white} /><circle cx="100" cy="88" r="21" fill={hot} /><circle cx="110" cy="78" r="7" fill={white} /><path d="M70 170h60l-12-26H82z" fill={ink} /><circle cx="148" cy="48" r="8" fill={sun} /></>,
  power: <><rect x="55" y="30" width="90" height="145" rx="18" fill={ink} /><rect x="84" y="17" width="32" height="14" rx="4" fill={ink} />{[0, 1, 2, 3].map((i) => <rect key={i} className="cell" style={{ animationDelay: `${i * 0.25}s` }} x="72" y={136 - i * 26} width="56" height="18" rx="5" fill={i === 3 ? sun : hot} />)}</>,
};
export default function Art({ name }: { name: string }) {
  return <svg viewBox="0 0 200 200" aria-hidden="true" className="art">{shapes[name]}</svg>;
}
