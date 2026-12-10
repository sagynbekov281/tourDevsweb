import { useEffect, useRef, useState } from 'react';
import { Section } from '../ui';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
// "3", "75+", "20" count up from 0 when the strip scrolls into view
function Count({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!m || !el) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(+m[1]); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), to = +m[1];
      const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1200); setN(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);   // eslint-disable-line
  return <span ref={ref}>{m ? n : value}{m ? m[2] : ''}</span>;
}
export default function StatsStrip() {
  const { tr, content } = useTx();
  if (!content.stat.length) return null;
  return (
    <Section>
      <div className="grid gap-4 sm:grid-cols-3">
        {content.stat.map((s, i) => (
          <Reveal key={s.id} delay={i * 100} className="h-full">
            <div className="card h-full text-center">
              <b className="block bg-gradient-to-b from-[#c4dbff] to-[#4d93ff] bg-clip-text text-5xl font-extrabold italic text-transparent md:text-6xl"><Count value={tr(s.value)} /></b>
              <span className="mt-2 block text-sm text-white/70">{tr(s.label)}</span>
            </div>
          </Reveal>))}
      </div>
    </Section>
  );
}