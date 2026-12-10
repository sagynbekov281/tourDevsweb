import { useEffect, useRef, useState } from 'react';
import { Section, Badge } from '../ui';
import Icon from '../Icon';
import Reveal from '../Reveal';
import RelatedProjects from '../RelatedProjects';
import { projectsFor } from '../../lib/match';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
import type { Item } from '../../data/types';
// Carousel. The arrow on the right pushes the cards to the left and the next partners slide in from the right
// (after the last one it jumps back to the start). The left arrow goes back. Auto-slides every 3.5 s, stops on hover.
// Click a partner → window with its projects (project field "partner" = partner name).
export default function Partners() {
  const { t, tr, S, content } = useTx();
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [sel, setSel] = useState<Item | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const step = () => { const el = ref.current; const c = el?.firstElementChild as HTMLElement | null; return c ? c.offsetWidth + 16 : 280; };
  const upd = () => { const el = ref.current; if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 }); };
  const next = () => { const el = ref.current; if (!el) return; if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' }); else el.scrollBy({ left: step(), behavior: 'smooth' }); };
  const prev = () => ref.current?.scrollBy({ left: -step(), behavior: 'smooth' });
  useEffect(() => {
    upd();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || paused) return;
    const id = setInterval(next, 3500);
    return () => clearInterval(id);
  }, [paused, content.partner.length]);   // eslint-disable-line
  if (!content.partner.length) return null;
  const arrow = 'absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/80 text-white backdrop-blur transition hover:border-ac2 hover:bg-ac';
  return (
    <Section id="partners" title={S('partnersTitle', 'sections.partnersTitle')}>
      <Reveal from="right" className="mx-auto max-w-6xl">
        <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {!edge.start && <button className={`${arrow} left-0 sm:-left-5`} aria-label={t('project.prev')} onClick={prev}><Icon name="arrowRight" className="h-5 w-5 rotate-180" /></button>}
          <div ref={ref} onScroll={upd} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {content.partner.map(p => {
              const rel = projectsFor(content.project, 'partner', tr(p.name), tr), clickable = rel.length > 0;
              return (
                <div key={p.id} role={clickable ? 'button' : undefined} tabIndex={clickable ? 0 : undefined} onClick={() => clickable && setSel(p)}
                  onKeyDown={e => { if (clickable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setSel(p); } }}
                  className={`card flex min-h-[170px] w-[70%] flex-none snap-start flex-col items-center justify-center text-center sm:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)] ${clickable ? 'cursor-pointer' : ''}`}>
                  {p.placeholder && <Badge />}
                  {safeUrl(p.logo) ? <img src={safeUrl(p.logo)} alt={tr(p.name)} loading="lazy" className="mx-auto mb-3 h-14 max-w-full object-contain" />
                    : <span aria-hidden className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-xl border border-dashed border-white/20 text-white/30">◇</span>}
                  <b className="text-sm font-medium">{tr(p.name)}</b>
                  {clickable && <span className="mt-2 text-xs text-ac2">{rel.length} {t('extra.projectsCount')} →</span>}
                  {safeUrl(p.url) && <a href={safeUrl(p.url)} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="mt-1 text-[11px] text-white/40 hover:text-ac2">{new URL(safeUrl(p.url)).hostname} ↗</a>}
                </div>);
            })}
          </div>
          <button className={`${arrow} right-0 sm:-right-5`} aria-label={t('project.next')} onClick={next}><Icon name="arrowRight" className="h-5 w-5" /></button>
        </div>
      </Reveal>
      {sel && <RelatedProjects title={tr(sel.name)} list={projectsFor(content.project, 'partner', tr(sel.name), tr)} onClose={() => setSel(null)} />}
    </Section>
  );
}