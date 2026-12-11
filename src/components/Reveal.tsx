import { useEffect, useRef, useState, type ReactNode } from 'react';
// Fades + slides its child in when it scrolls into view. Use delay={i * 90} for a stagger.
// from="auto" (default): cards in the left column come from the left, in the right column from the right,
// centered / full-width blocks (phone) alternate left, right, left… so every existing <Reveal> gets the effect without edits.
type Dir = 'left' | 'right' | 'up';
const HIDDEN: Record<Dir, string> = {
  left: 'opacity-0 [translate:-56px_0]',
  right: 'opacity-0 [translate:56px_0]',
  up: 'opacity-0 [translate:0_28px]'
};
let flip = 0;
export default function Reveal({ children, delay = 0, className = '', from = 'auto' }: { children: ReactNode; delay?: number; className?: string; from?: Dir | 'auto' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [dir, setDir] = useState<Dir>(from === 'auto' ? 'up' : from);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (from === 'auto') {
      const r = el.getBoundingClientRect(), vw = window.innerWidth, cx = (r.left + r.width / 2) / vw;
      setDir(r.width > vw * 0.7 ? (flip++ % 2 ? 'right' : 'left') : cx < 0.45 ? 'left' : cx > 0.55 ? 'right' : 'up');
    }
    if (!('IntersectionObserver' in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [from]);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${on ? 'opacity-100 [translate:0_0]' : `${HIDDEN[dir]} motion-reduce:opacity-100 motion-reduce:[translate:0_0]`} ${className}`}>
      {children}
    </div>
  );
}