import { useState } from 'react';
import { Section, Empty, lines } from '../ui';
import Icon from '../Icon';
import Reveal from '../Reveal';
import RelatedProjects from '../RelatedProjects';
import { projectsFor } from '../../lib/match';
import { useTx } from '../../hooks/useTx';
import type { Item } from '../../data/types';
// Home: staggered cards like the design. Services page (`detailed`): big cards with the list of what is included and a "view projects" button.
export default function Services({ detailed }: { detailed?: boolean }) {
  const { t, tr, S, content } = useTx();
  const [sel, setSel] = useState<Item | null>(null);
  const rel = (s: Item) => projectsFor(content.project, 'service', tr(s.title), tr);
  return (
    <Section id="services" title={detailed ? undefined : S('servicesTitle', 'sections.servicesTitle')}>
      {detailed ? (
        <div className="card-grid grid gap-5 md:grid-cols-2">
          {content.service.length ? content.service.map((s, i) => {
            const cnt = rel(s).length, feats = lines(tr(s.features));
            return (
              <Reveal key={s.id} delay={i * 80} className="h-full">
                <div className="card flex h-full flex-col">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-ac text-white"><Icon name={s.icon} className="h-6 w-6" /></span>
                    <div><b className="text-xl">{tr(s.title)}</b><p className="mt-1 text-sm text-white/65">{tr(s.text)}</p></div>
                  </div>
                  {feats.length > 0 && <div className="mt-5"><b className="text-xs uppercase tracking-wide text-white/45">{t('extra.features')}</b>
                    <ul className="mt-2 grid gap-2">{feats.map((f, k) => <li key={k} className="flex items-start gap-2.5 text-sm text-white/85"><span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#1f6bff]"><Icon name="check" className="h-3 w-3" /></span>{f}</li>)}</ul></div>}
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    {cnt > 0 && <button className="btn-ghost !min-h-[42px] text-sm" onClick={() => setSel(s)}>{t('extra.viewProjects')} · {cnt}</button>}
                  </div>
                </div>
              </Reveal>);
          }) : <Empty />}
        </div>
      ) : (
        <div className="card-grid mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.service.length ? content.service.map((s, i) => {
            const blue = i % 2 === 0, clickable = rel(s).length > 0;
            return (
              <Reveal key={s.id} delay={i * 90} className="lg:[&:nth-child(3n+2)]:-translate-y-6">
                <div role={clickable ? 'button' : undefined} tabIndex={clickable ? 0 : undefined} aria-label={clickable ? `${t('project.related')}: ${tr(s.title)}` : undefined}
                  onClick={() => clickable && setSel(s)} onKeyDown={e => { if (clickable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setSel(s); } }}
                  className={`group h-full transition-all duration-300 hover:[translate:0_-6px] ${clickable ? 'cursor-pointer' : ''} ${blue ? 'card-blue hover:shadow-[0_18px_50px_rgba(13,99,255,.55)]' : 'card-dark hover:border-ac/60 hover:shadow-[0_18px_50px_rgba(13,99,255,.25)]'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <b className="text-[15px] font-semibold leading-snug">{tr(s.title)}</b>
                    <span className={`grid h-9 w-9 flex-none place-items-center rounded-lg transition duration-300 group-hover:rotate-12 group-hover:scale-110 ${blue ? 'bg-black' : 'bg-ac'} text-white`}><Icon name={s.icon} className="h-4 w-4" /></span>
                  </div>
                  <p className="mt-10 text-xs leading-relaxed text-white/75">{tr(s.text)}</p>
                </div>
              </Reveal>);
          }) : <Empty />}
        </div>)}
      {sel && <RelatedProjects title={tr(sel.title)} list={rel(sel)} onClose={() => setSel(null)} />}
    </Section>
  );
}
