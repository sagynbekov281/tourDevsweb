import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Section, Empty, Badge } from '../ui';
import Icon from '../Icon';
import Reveal from '../Reveal';
import { ProjectDetail } from '../ProjectDialogs';
import { projectsFor } from '../../lib/match';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
import type { Item } from '../../data/types';
const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
// Home: first `limit` projects + link to the page. Projects page (`filterable`): chips by service (direction).
// Card = browser window with the screenshot + tags, result, short text and stack, so the client sees what it looks like at a glance.
export default function Projects({ limit, filterable }: { limit?: number; filterable?: boolean }) {
  const { t, tr, lang, S, content } = useTx();
  const [sel, setSel] = useState<Item | null>(null);
  const [f, setF] = useState('');                       // '' = all; otherwise a service title
  const x = (p: Item, k: string) => tr((p as any)[k]) || '';
  const chips = filterable ? content.service.filter(s => projectsFor(content.project, 'service', tr(s.title), tr).length) : [];
  let list = filterable && f ? projectsFor(content.project, 'service', f, tr) : content.project;
  if (limit) list = list.slice(0, limit);
  const chip = (on: boolean) => `min-h-[40px] rounded-full border px-4 text-sm transition ${on ? 'border-ac bg-ac text-white' : 'border-white/15 text-white/70 hover:border-ac2'}`;
  return (
    <Section id="projects" title={filterable ? undefined : S('projectsTitle', 'sections.projectsTitle')}>
      {chips.length > 0 && <div className="mb-8 flex flex-wrap gap-2" role="group"><button className={chip(!f)} onClick={() => setF('')}>{t('extra.all')}</button>{chips.map(s => <button key={s.id} className={chip(f === tr(s.title))} aria-pressed={f === tr(s.title)} onClick={() => setF(tr(s.title))}>{tr(s.title)}</button>)}</div>}
      <div className="card-grid mx-auto grid w-full gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
        {list.length ? list.map((p, i) => {
          const url = safeUrl(p.url), tech = x(p, 'tech').split(',').map(s => s.trim()).filter(Boolean).slice(0, 4), res = x(p, 'result'), year = x(p, 'year');
          return (
            <Reveal key={p.id} delay={(i % 6) * 70} className="h-full">
              <article role="button" tabIndex={0} aria-label={`${t('project.details')}: ${tr(p.title)}`} onClick={() => setSel(p)}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(p); } }}
                className="card group flex h-full cursor-pointer flex-col overflow-hidden !p-0">
                {/* browser window with the screenshot */}
                <div className="border-b border-white/5 bg-[#0b1226]">
                  <div className="flex items-center gap-1.5 bg-[#0e1730] px-3 py-2">
                    <span aria-hidden className="h-2 w-2 rounded-full bg-[#ff5f57]" /><span aria-hidden className="h-2 w-2 rounded-full bg-[#febc2e]" /><span aria-hidden className="h-2 w-2 rounded-full bg-[#28c840]" />
                    <span className="ml-2 min-w-0 flex-1 truncate rounded bg-black/30 px-2 py-0.5 text-[10px] text-white/40">{host(url) || t('common.projectSite')}</span>
                  </div>
                  <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[16/10]">
                    {safeUrl(p.image)
                      ? <img src={safeUrl(p.image)} alt={tr(p.title)} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                      : <div className="relative h-full overflow-hidden bg-[linear-gradient(135deg,#dceaff,#f7faff)]">
                          <img src="/laptop.png" alt="" loading="lazy" className="absolute bottom-[-8%] left-1/2 h-[88%] w-[88%] -translate-x-1/2 object-contain" />
                          <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#eef4fb] to-transparent" />
                        </div>}
                    <div className="absolute inset-0 grid place-items-center bg-black/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100"><span className="rounded-full bg-ac px-4 py-2 text-sm">{lang === 'en' ? 'View project' : 'Смотреть проект'}</span></div>
                    {p.placeholder && <Badge />}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    {x(p, 'service') && <span className="w-fit rounded-full bg-ac/15 px-2.5 py-0.5 text-[11px] text-ac2">{x(p, 'service').split(',')[0]}</span>}
                    {year && <span className="text-[11px] text-white/40">{year}</span>}
                  </div>
                  <b className="text-lg font-semibold">{tr(p.title)}</b>
                  <small className="mt-0.5 text-white/50">{tr(p.type)}</small>
                  {res && <p className="mt-3 flex items-start gap-2 text-sm font-medium text-white"><Icon name="check" className="mt-0.5 h-4 w-4 flex-none text-ac2" />{res}</p>}
                  <p className="mt-2 line-clamp-2 text-sm text-white/60">{tr(p.desc)}</p>
                  {tech.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{tech.map(s => <span key={s} className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-white/60">{s}</span>)}</div>}
                  <span className="mt-auto pt-4 text-sm text-ac2">{t('project.details')} →</span>
                </div>
              </article>
            </Reveal>);
        }) : <Empty />}
      </div>
      {limit !== undefined && <div className="mt-8 text-center"><Link className="btn-ghost" to="/projects">{t('common.allProjects')}</Link></div>}
      {sel && <ProjectDetail p={sel} onClose={() => setSel(null)} />}
    </Section>
  );
}