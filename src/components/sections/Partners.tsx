import { Section, Badge } from '../ui';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
export default function Partners() {
  const { tr, S, content } = useTx();
  if (!content.partner.length) return null;
  return (
    <Section id="partners" title={S('partnersTitle', 'sections.partnersTitle')}>
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {content.partner.map((p, i) => {
          const inner = <>
            {p.placeholder && <Badge />}
            {safeUrl(p.logo) ? <img src={safeUrl(p.logo)} alt={tr(p.name)} loading="lazy" className="mx-auto mb-2 h-12 max-w-full object-contain" />
              : <span aria-hidden className="mx-auto mb-2 grid h-12 w-12 place-items-center rounded-xl border border-dashed border-white/20 text-white/30">◇</span>}
            <small className="text-white/70">{tr(p.name)}</small></>;
          return (
            <Reveal key={p.id} delay={i * 70} className="h-full">
              {safeUrl(p.url)
                ? <a className="card flex h-full flex-col items-center justify-center text-center" href={safeUrl(p.url)} target="_blank" rel="noopener noreferrer">{inner}</a>
                : <div className="card flex h-full flex-col items-center justify-center text-center">{inner}</div>}
            </Reveal>);
        })}
      </div>
    </Section>
  );
}
