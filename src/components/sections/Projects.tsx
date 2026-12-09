import { Link } from 'react-router-dom';
import { Section, Empty, Badge } from '../ui';
import Reveal from '../Reveal';
import { useTx } from '../../hooks/useTx';
import { safeUrl } from '../../lib/api';
export default function Projects({ limit, hideEmpty }: { limit?: number; hideEmpty?: boolean }) {
  const { t, tr, S, content } = useTx();
  const list = limit ? content.project.slice(0, limit) : content.project;
  if (hideEmpty && !content.project.length) return null;
  return (
    <Section id="projects" title={S('projectsTitle', 'sections.projectsTitle')}>
      <div className="grid-auto">
        {list.length ? list.map((p, i) => (
          <Reveal key={p.id} delay={i * 90} className="h-full">
            <article className="card group flex h-full flex-col overflow-hidden !p-0">
              <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#10204a] to-[#05070d]">
                {safeUrl(p.image)
                  ? <img src={safeUrl(p.image)} alt={tr(p.title)} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  : <div className="grid h-full place-items-center text-xs text-white/30">{t('common.preview')}</div>}
                {p.placeholder && <Badge />}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <b className="text-lg font-semibold">{tr(p.title)}</b>
                <small className="mt-0.5 text-ac2">{tr(p.type)}</small>
                <p className="mt-3 text-sm text-white/60">{tr(p.desc)}</p>
                {safeUrl(p.url) && <a className="mt-auto pt-4 text-sm text-ac2 hover:underline" href={safeUrl(p.url)} target="_blank" rel="noopener noreferrer">{t('common.openSite')} →</a>}
              </div>
            </article>
          </Reveal>)) : <Empty />}
      </div>
      {limit && content.project.length > limit && <div className="mt-8 text-center"><Link className="btn-ghost" to="/projects">{t('common.all')}</Link></div>}
    </Section>
  );
}
