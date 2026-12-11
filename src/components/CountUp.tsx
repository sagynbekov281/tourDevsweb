import { useEffect, useRef, useState } from 'react';

export default function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!match || !element) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(+match[1]);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const target = +match[1];
      const tick = (time: number) => {
        const progress = Math.min(1, (time - start) / 1200);
        setCount(Math.round(target * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });

    observer.observe(element);
    return () => observer.disconnect();
  }, [value]); // eslint-disable-line

  return <span ref={ref}>{match ? count : value}{match ? match[2] : ''}</span>;
}
