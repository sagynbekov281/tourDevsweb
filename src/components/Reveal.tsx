import { useEffect, useRef, useState, type ReactNode } from 'react';
// Fades + slides its child up when it scrolls into view. Use delay={i * 90} for a stagger.
export default function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${on ? 'opacity-100 [translate:0_0]' : 'opacity-0 [translate:0_28px] motion-reduce:opacity-100 motion-reduce:[translate:0_0]'} ${className}`}>
      {children}
    </div>
  );
}
