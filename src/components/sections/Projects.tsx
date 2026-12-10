import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Section, Empty, Badge } from '../ui';
import Reveal from '../Reveal';
import { ProjectDetail } from '../ProjectDialogs';
import { projectsFor } from '../../lib/match';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
import type { Item } from '../../data/types';
// Home: first `limit` projects + link to the page. Projects page (`filterable`): chips by service (direction).
export default function Projects({ limit, filterable }: { limit?: number; filterable?: boolean }) {
  const { t, tr, S, content } = useTx();
  const [sel, setSel] = useState<Item | null>(null);
  const [f, setF] = useState('');                       // '' = all; otherwise a service title
  const chips = filterable ? content.service.filter(s => projectsFor(content.project, 'service', tr(s.title), tr).length) : [];
  let list = filterable && f ? projectsFor(content.project, 'service', f, tr) : content.project;
  if (limit) list = list.slice(0, limit);
  const chip = (on: boolean) => `min-h-[40px] rounded-full border px-4 text-sm transition ${on ? 'border-ac bg-ac text-white' : 'border-white/15 text-white/70 hover:border-ac2'}`;
  return (
    <Section id="projects" title={filterable ? undefined : S('projectsTitle', 'sections.projectsTitle')}>
      {chips.length > 0 && <div className="mb-8 flex flex-wrap gap-2" role="group"><button className={chip(!f)} onClick={() => setF('')}>{t('extra.all')}</button>{chips.map(s => <button key={s.id} className={chip(f === tr(s.title))} aria-pressed={f === tr(s.title)} onClick={() => setF(tr(s.title))}>{tr(s.title)}</button>)}</div>}
      <div className="grid-auto">
        {list.length ? list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 6) * 70} className="h-full">
            <article role="button" tabIndex={0} aria-label={`${t('project.details')}: ${tr(p.title)}`} onClick={() => setSel(p)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(p); } }}
              className="card group flex h-full cursor-pointer flex-col overflow-hidden !p-0">
              <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#10204a] to-[#05070d]">
                {safeUrl(p.image)
                  ? <img src={safeUrl(p.image)} alt={tr(p.title)} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  : <div className="grid h-full place-items-center text-xs text-white/30">{t('common.preview')}</div>}
                {p.placeholder && <Badge />}
              </div>
              <div className="flex flex-1 flex-col p-5">
                {tr(p.service) && <span className="mb-2 w-fit rounded-full bg-ac/15 px-2.5 py-0.5 text-[11px] text-ac2">{tr(p.service).split(',')[0]}</span>}
                <b className="text-lg font-semibold">{tr(p.title)}</b>
                <small className="mt-0.5 text-white/50">{tr(p.type)}</small>
                <p className="mt-3 line-clamp-3 text-sm text-white/60">{tr(p.desc)}</p>
                <span className="mt-auto pt-4 text-sm text-ac2">{t('project.details')} →</span>
              </div>
            </article>
          </Reveal>)) : <Empty />}
      </div>
      {limit && content.project.length > limit && <div className="mt-8 text-center"><Link className="btn-ghost" to="/projects">{t('common.all')}</Link></div>}
      {sel && <ProjectDetail p={sel} onClose={() => setSel(null)} />}
    </Section>
  );
}
