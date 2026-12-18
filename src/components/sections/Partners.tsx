import { useEffect, useRef, useState } from 'react';
import { Section, Badge } from '../ui';
import Reveal from '../Reveal';
import RelatedProjects from '../RelatedProjects';
import { projectsFor } from '../../lib/match';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
import type { Item } from '../../data/types';
const wrapScroll = (position: number, cycleWidth: number) =>
  cycleWidth > 0 ? ((position % cycleWidth) + cycleWidth) % cycleWidth : position;

export default function Partners() {
  const { t, tr, S, content } = useTx();
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; scrollLeft: number; moved: boolean } | null>(null);
  const cycleWidth = useRef(0);
  const suppressClick = useRef(false);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [sel, setSel] = useState<Item | null>(null);
  const hasCarousel = content.partner.length > 1;

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasCarousel) return;
    const center = () => {
      const first = el.children.item(0), repeated = el.children.item(content.partner.length);
      cycleWidth.current = first && repeated ? repeated.getBoundingClientRect().left - first.getBoundingClientRect().left : 0;
      if (cycleWidth.current) el.scrollLeft = cycleWidth.current;
    };
    center();
    window.addEventListener('resize', center);
    return () => window.removeEventListener('resize', center);
  }, [content.partner.length, hasCarousel]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || paused || !hasCarousel) return;
    let frame = 0;
    let previous = performance.now();
    const move = (now: number) => {
      const el = ref.current;
      if (el) el.scrollLeft = wrapScroll(el.scrollLeft - (now - previous) * 0.03, cycleWidth.current);
      previous = now;
      frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [paused, hasCarousel]);   // eslint-disable-line

  useEffect(() => {
    if (!dragging) return;
    const move = (event: MouseEvent) => {
      const el = ref.current, start = drag.current;
      if (!el || !start) return;
      const distance = event.clientX - start.x;
      if (Math.abs(distance) > 4) start.moved = true;
      if (!start.moved) return;
      event.preventDefault();
      el.scrollLeft = wrapScroll(start.scrollLeft - distance, cycleWidth.current);
    };
    const end = () => {
      suppressClick.current = Boolean(drag.current?.moved);
      drag.current = null;
      setDragging(false);
      setPaused(false);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', end);
    };
  }, [dragging]);

  if (!content.partner.length) return null;
  const partners = hasCarousel ? [...content.partner, ...content.partner] : content.partner;
  const cardWidth = !hasCarousel || content.partner.length === 2
    ? 'sm:w-full lg:w-full'
    : content.partner.length === 3
      ? 'sm:w-1/3 lg:w-1/3'
    : 'sm:w-[calc(50%-20px)] lg:w-[calc(50%-20px)]';
  return (
    <Section id="partners" title={S('partnersTitle', 'sections.partnersTitle')}>
      <Reveal from="right" className="mx-auto max-w-6xl">
        <div className="relative">
          <div ref={ref}
            onMouseDown={event => {
              if (!hasCarousel || event.button !== 0 || !ref.current) return;
              suppressClick.current = false;
              drag.current = { x: event.clientX, scrollLeft: ref.current.scrollLeft, moved: false };
              setPaused(true);
              setDragging(true);
            }}
            onClickCapture={event => {
              if (!suppressClick.current) return;
              event.preventDefault();
              event.stopPropagation();
              suppressClick.current = false;
            }}
            onScroll={() => {
              const el = ref.current;
              if (!el || !hasCarousel) return;
              if (el.scrollLeft > cycleWidth.current + 1) el.scrollLeft = wrapScroll(el.scrollLeft, cycleWidth.current);
            }}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            onDragStart={event => event.preventDefault()}
            aria-label={S('partnersTitle', 'sections.partnersTitle')}
            className={`card-row flex gap-0 overflow-x-auto px-1 py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${hasCarousel ? `cursor-grab select-none ${dragging ? 'cursor-grabbing' : ''}` : 'justify-center'}`}>
            {partners.map((p, index) => {
              const repeated = hasCarousel && index >= content.partner.length;
              const name = tr(p.name).trim(), logo = safeUrl(p.logo), url = safeUrl(p.url);
              const rel = projectsFor(content.project, 'partner', name, tr), clickable = rel.length > 0;
              const hasText = Boolean(name || clickable || url);
              return (
                <div key={`${p.id}-${repeated ? 'repeat' : 'original'}`} aria-hidden={repeated || undefined}
                  role={clickable && !repeated ? 'button' : undefined} tabIndex={clickable && !repeated ? 0 : undefined}
                  onClick={() => clickable && !repeated && setSel(p)}
                  onKeyDown={e => { if (!repeated && clickable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setSel(p); } }}
                  className={`flex min-h-[180px] w-full flex-none flex-col items-center justify-center px-3 py-4 text-center ${cardWidth} ${clickable && !repeated ? 'cursor-pointer' : ''}`}>
                  {p.placeholder && <Badge />}
                  {logo ? <img src={logo} alt={name} loading="lazy" className={`mx-auto h-32 w-full max-w-[320px] object-contain ${hasText ? 'mb-4' : ''}`} />
                    : <span aria-hidden className={`text-4xl text-white/30 ${hasText ? 'mb-4' : ''}`}>◇</span>}
                  {name && <b className="text-sm font-medium">{name}</b>}
                  {clickable && <span className="mt-2 text-xs text-ac2">{rel.length} {t('extra.projectsCount')} →</span>}
                  {!repeated && url && <a href={url} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="mt-1 text-[11px] text-white/40 hover:text-ac2">{new URL(url).hostname} ↗</a>}
                </div>);
            })}
          </div>
        </div>
      </Reveal>
      {sel && <RelatedProjects title={tr(sel.name)} list={projectsFor(content.project, 'partner', tr(sel.name), tr)} onClose={() => setSel(null)} />}
    </Section>
  );
}

