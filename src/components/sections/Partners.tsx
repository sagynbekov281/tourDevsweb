import { useEffect, useRef, useState } from 'react';
import { Section, Badge } from '../ui';
import Icon from '../Icon';
import Reveal from '../Reveal';
import RelatedProjects from '../RelatedProjects';
import { projectsFor } from '../../lib/match';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
import type { Item } from '../../data/types';
// The repeated cards let the carousel wrap without a visible jump.
// Click a partner → window with its projects (project field "partner" = partner name).
export default function Partners() {
  const { t, tr, S, content } = useTx();
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [sel, setSel] = useState<Item | null>(null);
  const loopOffset = () => {
    const el = ref.current, first = el?.children.item(0), repeated = el?.children.item(content.partner.length);
    return first && repeated ? repeated.getBoundingClientRect().left - first.getBoundingClientRect().left : 0;
  };
  const wrap = () => {
    const el = ref.current, offset = loopOffset();
    if (!el || !offset || el.scrollLeft < offset) return;
    el.style.scrollBehavior = 'auto';
    el.scrollLeft -= offset;
    requestAnimationFrame(() => { el.style.scrollBehavior = ''; });
  };
  const step = () => {
    const el = ref.current, card = el?.firstElementChild as HTMLElement | null;
    return card ? card.offsetWidth + parseFloat(getComputedStyle(el!).columnGap || '0') : 280;
  };
  const next = () => ref.current?.scrollBy({ left: step(), behavior: 'smooth' });
  const prev = () => {
    const el = ref.current;
    if (!el) return;
    if (el.scrollLeft < step()) {
      const offset = loopOffset();
      el.style.scrollBehavior = 'auto';
      el.scrollLeft += offset;
      requestAnimationFrame(() => { el.style.scrollBehavior = ''; el.scrollBy({ left: -step(), behavior: 'smooth' }); });
      return;
    }
    el.scrollBy({ left: -step(), behavior: 'smooth' });
  };
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || paused || content.partner.length < 2) return;
    const id = setInterval(next, 2500);
    return () => clearInterval(id);
  }, [paused, content.partner.length]);   // eslint-disable-line
  if (!content.partner.length) return null;
  const arrow = 'absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/80 text-white backdrop-blur transition hover:border-ac2 hover:bg-ac';
  const partners = [...content.partner, ...content.partner];
  return (
    <Section id="partners" title={S('partnersTitle', 'sections.partnersTitle')}>
      <Reveal from="right" className="mx-auto max-w-6xl">
        <div className="relative" onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) setPaused(true); }} onMouseLeave={() => setPaused(false)}>
          <button className={`${arrow} hidden left-0 sm:grid sm:-left-5`} aria-label={t('project.prev')} onClick={prev}><Icon name="arrowRight" className="h-5 w-5 rotate-180" /></button>
          <div ref={ref} onScroll={wrap} onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}
            className="card-row flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {partners.map((p, index) => {
              const repeated = index >= content.partner.length;
              const rel = projectsFor(content.project, 'partner', tr(p.name), tr), clickable = rel.length > 0;
              return (
                <div key={`${p.id}-${repeated ? 'repeat' : 'original'}`} aria-hidden={repeated || undefined}
                  role={clickable && !repeated ? 'button' : undefined} tabIndex={clickable && !repeated ? 0 : undefined}
                  onClick={() => clickable && !repeated && setSel(p)}
                  onKeyDown={e => { if (!repeated && clickable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setSel(p); } }}
                  className={`card flex min-h-[170px] w-full flex-none snap-start flex-col items-center justify-center text-center sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] ${clickable && !repeated ? 'cursor-pointer' : ''}`}>
                  {p.placeholder && <Badge />}
                  {safeUrl(p.logo) ? <img src={safeUrl(p.logo)} alt={tr(p.name)} loading="lazy" className="mx-auto mb-3 h-14 max-w-full object-contain" />
                    : <span aria-hidden className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-xl border border-dashed border-white/20 text-white/30">◇</span>}
                  <b className="text-sm font-medium">{tr(p.name)}</b>
                  {clickable && <span className="mt-2 text-xs text-ac2">{rel.length} {t('extra.projectsCount')} →</span>}
                  {!repeated && safeUrl(p.url) && <a href={safeUrl(p.url)} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="mt-1 text-[11px] text-white/40 hover:text-ac2">{new URL(safeUrl(p.url)).hostname} ↗</a>}
                </div>);
            })}
          </div>
          <button className={`${arrow} hidden right-0 sm:grid sm:-right-5`} aria-label={t('project.next')} onClick={next}><Icon name="arrowRight" className="h-5 w-5" /></button>
        </div>
      </Reveal>
      {sel && <RelatedProjects title={tr(sel.name)} list={projectsFor(content.project, 'partner', tr(sel.name), tr)} onClose={() => setSel(null)} />}
    </Section>
  );
}