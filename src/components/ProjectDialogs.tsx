import { Link } from 'react-router-dom';
import Modal, { SCROLL } from './Modal';
import Icon from './Icon';
import { Badge } from './ui';
import { useTx } from '../hooks/useTx';
import { safeUrl } from '../lib/api';
import type { Item } from '../data/types';

const lines = (s: string) => s.split('\n').map(x => x.trim()).filter(Boolean);

// ONE project: picture with the title on it, scrolling text, fixed footer with the "Подробнее" button (link to the project).
export function ProjectDetail({ p, onClose }: { p: Item; onClose: () => void }) {
  const { t, tr } = useTx();
  const blocks = ([[t('project.task'), lines(tr(p.task))], [t('project.solution'), lines(tr(p.solution))]] as [string, string[]][]).filter(([, v]) => v.length);
  const tech = tr(p.tech).split(',').map(x => x.trim()).filter(Boolean);
  const service = tr(p.service).split(',')[0].trim(), partner = tr(p.partner), url = safeUrl(p.url);
  return (
    <Modal bare onClose={onClose} title={tr(p.title)}>
      <div className="relative h-56 flex-none overflow-hidden bg-gradient-to-br from-[#16306b] to-[#05070d] sm:h-72">
        {safeUrl(p.image) ? <img src={safeUrl(p.image)} alt="" className="absolute inset-0 h-full w-full object-cover" /> : <div className="absolute inset-0 grid place-items-center pb-16 text-sm text-white/25">{t('common.preview')}</div>}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1226] via-[#0a1226]/55 to-transparent" />
        {p.placeholder && <Badge />}
        <button autoFocus onClick={onClose} aria-label={t('project.close')} className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-xl bg-white/15 text-xl text-white backdrop-blur hover:bg-white/30">×</button>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-7">
          <div className="min-w-0">
            <h3 className="text-2xl font-bold leading-tight sm:text-3xl">{tr(p.title)}</h3>
            {tr(p.type) && <p className="mt-1 flex items-center gap-1.5 text-sm text-white/60"><Icon name="code" className="h-3.5 w-3.5 flex-none" />{tr(p.type)}</p>}
          </div>
          {service && <span className="hidden flex-none rounded-full border border-white/20 bg-black/50 px-4 py-1.5 text-sm font-medium text-ac2 backdrop-blur sm:block">{service}</span>}
        </div>
      </div>
      <div className={`flex-1 overflow-y-auto px-5 py-6 sm:px-7 ${SCROLL}`}>
        {tr(p.desc) && <p className="whitespace-pre-line text-white/75">{tr(p.desc)}</p>}
        {blocks.map(([h, items]) => (
          <div key={h} className="mt-6">
            <b className="text-xs uppercase tracking-widest text-white/45">{h}</b>
            <ul className="mt-3 grid gap-3">{items.map((x, i) => <li key={i} className="flex items-start gap-3 text-white/85"><Icon name="check" className="mt-1 h-4 w-4 flex-none text-ac2" /><span>{x}</span></li>)}</ul>
          </div>))}
        {tech.length > 0 && <div className="mt-6"><b className="text-xs uppercase tracking-widest text-white/45">{t('project.tech')}</b><div className="mt-3 flex flex-wrap gap-2">{tech.map(x => <span key={x} className="rounded-full border border-ac/30 bg-ac/10 px-3.5 py-1.5 text-sm text-ac2">{x}</span>)}</div></div>}
      </div>
      <div className="flex flex-none items-center justify-between gap-4 border-t border-white/10 bg-[#0a1226] px-5 py-4 sm:px-7 sm:py-5">
        <div className="min-w-0">
          <b className="block truncate text-lg">{service || tr(p.title)}</b>
          {partner && <small className="text-white/50">{t('project.partner')}: {partner}</small>}
        </div>
        {url
          ? <a className="btn flex-none gap-2 px-6" href={url} target="_blank" rel="noopener noreferrer">{t('project.more')}<Icon name="arrowRight" className="h-4 w-4" /></a>
          : <Link className="btn flex-none gap-2 px-6" to="/contacts" onClick={onClose}>{t('hero.contact')}<Icon name="arrowRight" className="h-4 w-4" /></Link>}
      </div>
    </Modal>
  );
}

// List of projects (opens from a partner / a service); click a project → onOpen(project)
export function ProjectList({ title, list, onClose, onOpen }: { title: string; list: Item[]; onClose: () => void; onOpen: (p: Item) => void }) {
  const { t, tr } = useTx();
  return (
    <Modal onClose={onClose} title={title} wide>
      <p className="text-sm uppercase tracking-wide text-white/50">{t('project.related')}</p>
      <h3 className="mb-6 text-2xl font-bold">{title}</h3>
      {list.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {list.map(p => (
            <button key={p.id} onClick={() => onOpen(p)} className="card group relative overflow-hidden !p-0 text-left">
              <div className="relative aspect-video bg-gradient-to-br from-[#10204a] to-[#05070d]">
                {safeUrl(p.image) ? <img src={safeUrl(p.image)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <div className="grid h-full place-items-center text-xs text-white/30">{t('common.preview')}</div>}
                {p.placeholder && <Badge />}
              </div>
              <div className="p-4"><b className="block">{tr(p.title)}</b><small className="text-ac2">{tr(p.type)}</small></div>
            </button>))}
        </div>) : <p className="text-white/60">{t('project.none')}</p>}
    </Modal>
  );
}
