import { Section } from '../ui';
import Reveal from '../Reveal';
import CountUp from '../CountUp';
import { useTx } from '../../hooks/useTx';
export default function StatsStrip() {
  const { tr, content } = useTx();
  if (!content.stat.length) return null;
  return (
    <Section>
      <div className="card-grid stats-strip-grid grid gap-4 sm:grid-cols-3">
        {content.stat.map((s, i) => (
          <Reveal key={s.id} delay={i * 100} className="h-full">
            <div className="card h-full text-center">
              <b className="block bg-gradient-to-b from-[#c4dbff] to-[#4d93ff] bg-clip-text text-5xl font-extrabold italic text-transparent md:text-6xl"><CountUp value={tr(s.value)} /></b>
              <span className="mt-2 block text-sm text-white/70">{tr(s.label)}</span>
            </div>
          </Reveal>))}
      </div>
    </Section>
  );
}