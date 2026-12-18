import { useEffect, useRef, useState } from 'react';
import { Section } from '../ui';
import Icon from '../Icon';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
// "How we work": steps list on the left (slides in from the left), details of the active step on the right (from the right).
// The active tab, detail card and progress bar all follow the same step index.
export default function Stages() {
  const { t, tr, S, content } = useTx();
  const list = content.stage, n = list.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!n || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => setI(x => (x + 1) % n), 3000);
    return () => clearTimeout(id);
  }, [i, n, paused]);
  useEffect(() => {
    if (window.matchMedia('(min-width: 1024px)').matches) return;
    const tabs = tabsRef.current, active = tabs?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!tabs || !active) return;
    const left = active.getBoundingClientRect().left - tabs.getBoundingClientRect().left + tabs.scrollLeft - (tabs.clientWidth - active.offsetWidth) / 2;
    tabs.scrollTo({ left: Math.max(0, Math.min(left, tabs.scrollWidth - tabs.clientWidth)), behavior: 'smooth' });
  }, [i, n]);
  if (!n) return null;
  const k = Math.min(i, n - 1), cur = list[k];
  const cols = ([[t('stages.you'), tr(cur.you)], [t('stages.we'), tr(cur.we)]] as [string, string][]).filter(([, v]) => v);
  return (
    <Section id="stages" title={S('stagesTitle', 'sections.stagesTitle')}>
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[300px_1fr]" onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)} onTouchCancel={() => setPaused(false)}>
        <Reveal from="left" className="min-w-0">
          <div ref={tabsRef} role="tablist" aria-label={S('stagesTitle', 'sections.stagesTitle')} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            {list.map((s, j) => (
              <button key={s.id} role="tab" aria-selected={j === k} onClick={() => setI(j)}
                className={`relative flex flex-none items-center gap-3 rounded-2xl border px-4 py-3 text-left transition lg:rounded-xl lg:border-0 lg:py-4 ${j === k ? 'border-ac bg-ac/10' : 'border-white/10 hover:bg-white/5'}`}>
                {j < n - 1 && <span aria-hidden className={`absolute left-[39px] top-[58px] hidden h-[calc(100%-42px)] w-px lg:block ${j < k ? 'bg-ac' : 'bg-white/10'}`} />}
                <span className={`relative z-10 grid h-10 w-10 flex-none place-items-center rounded-full border text-sm font-bold transition ${j === k ? 'border-ac bg-ac text-white shadow-glow' : j < k ? 'border-ac/60 bg-[#0a1a40] text-ac2' : 'border-white/15 bg-bg text-white/60'}`}>{j < k ? <Icon name="check" className="h-4 w-4" /> : j + 1}</span>
                <span className={`whitespace-nowrap text-sm lg:whitespace-normal ${j === k ? 'font-semibold text-white' : 'text-white/60'}`}>{tr(s.title)}</span>
              </button>))}
          </div>
        </Reveal>
        <Reveal from="right" className="min-w-0">
          <div className="card relative overflow-hidden !p-4 sm:!p-6 md:!p-9">
            <span aria-hidden className="stage-watermark pointer-events-none absolute right-4 top-3 select-none text-[9rem] font-extrabold italic leading-none text-white/[0.04]">{k + 1}</span>
            <div key={k} className="rise relative">
              <p className="text-xs uppercase tracking-widest text-ac2">{t('stages.step')} {k + 1} {t('stages.of')} {n}</p>
              <h3 className="mt-2 text-xl font-bold sm:text-2xl md:text-3xl">{tr(cur.title)}</h3>
              <p className="mt-3 max-w-xl text-white/70">{tr(cur.text)}</p>
              {cols.length > 0 && <div className="mt-6 grid gap-3 sm:grid-cols-2">{cols.map(([h, v]) => <div key={h} className="rounded-2xl border border-white/10 bg-black/30 p-4"><b className="text-xs uppercase tracking-wide text-white/50">{h}</b><p className="mt-1 text-sm text-white/85">{v}</p></div>)}</div>}
            </div>
            <div className="relative mt-8 flex items-center gap-4">
              <div role="progressbar" aria-valuemin={1} aria-valuemax={n} aria-valuenow={k + 1} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-ac transition-[width] duration-300 ease-out" style={{ width: `${((k + 1) / n) * 100}%` }} /></div>
              <button aria-label={t('project.prev')} onClick={() => setI((k - 1 + n) % n)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 hover:border-ac2 hover:bg-ac"><Icon name="arrowRight" className="h-4 w-4 rotate-180" /></button>
              <button aria-label={t('project.next')} onClick={() => setI((k + 1) % n)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 hover:border-ac2 hover:bg-ac"><Icon name="arrowRight" className="h-4 w-4" /></button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}