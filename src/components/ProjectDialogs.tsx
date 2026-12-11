import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Modal, { SCROLL } from './Modal';
import Icon from './Icon';
import { Badge } from './ui';
import { useTx } from '../hooks/useTx';
import { safeUrl } from '../lib/api';
import type { Item } from '../data/types';

const lines = (s: string) => s.split('\n').map(x => x.trim()).filter(Boolean);

// ONE project: gallery (swipe / arrows / thumbnails), key facts, task → solution → result, stack,
// and a footer that leads the client to "discuss a project like this" (the form gets the project name).
export function ProjectDetail({ p, onClose }: { p: Item; onClose: () => void }) {
  const { t, tr, lang } = useTx();
  const L = (ru: string, en: string) => (lang === 'en' ? en : ru);
  const x = (k: string) => tr((p as any)[k]) || '';
  const title = tr(p.title), url = safeUrl(p.url);
  const pics = [safeUrl(p.image), ...lines(String((p as any).gallery || '')).map(u => safeUrl(u))].filter(Boolean) as string[];
  const [i, setI] = useState(0), tx = useRef(0);
  const go = (d: number) => setI(v => (v + d + pics.length) % pics.length);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (pics.length < 2) return; if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [pics.length]);   // eslint-disable-line
  const facts = ([[L('Направление', 'Direction'), x('service').split(',')[0].trim()], [L('Заказчик', 'Client'), x('partner')], [L('Год', 'Year'), x('year')], [L('Срок', 'Duration'), x('duration')]] as [string, string][]).filter(([, v]) => v);
  const blocks = ([[t('project.task'), lines(x('task'))], [t('project.solution'), lines(x('solution'))]] as [string, string[]][]).filter(([, v]) => v.length);
  const tech = x('tech').split(',').map(s => s.trim()).filter(Boolean), result = x('result');
  const round = 'absolute top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-ac';
  return (
    <Modal bare wide onClose={onClose} title={title}>
      <div className="flex-none">
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#16306b] to-[#05070d] sm:h-80"
          onTouchStart={e => { tx.current = e.touches[0].clientX; }} onTouchEnd={e => { const d = e.changedTouches[0].clientX - tx.current; if (pics.length > 1 && Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}>
          {pics.length ? <img key={i} src={pics[i]} alt={title} className="rise absolute inset-0 h-full w-full object-cover object-top" />
            : <div className="absolute inset-0 grid place-items-center pb-16 text-sm text-white/25">{t('common.preview')}</div>}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1226] via-[#0a1226]/50 to-transparent" />
          {p.placeholder && <Badge />}
          <button autoFocus onClick={onClose} aria-label={t('project.close')} className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-xl bg-white/15 text-xl text-white backdrop-blur hover:bg-white/30">×</button>
          {pics.length > 1 && <>
            <span className="absolute left-4 top-4 z-20 rounded-full bg-black/50 px-3 py-1 text-xs backdrop-blur">{i + 1} / {pics.length}</span>
            <button aria-label={t('project.prev')} onClick={() => go(-1)} className={`${round} left-3`}><Icon name="arrowRight" className="h-4 w-4 rotate-180" /></button>
            <button aria-label={t('project.next')} onClick={() => go(1)} className={`${round} right-3`}><Icon name="arrowRight" className="h-4 w-4" /></button></>}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <h3 className="text-2xl font-bold leading-tight sm:text-3xl">{title}</h3>
            {tr(p.type) && <p className="mt-1 flex items-center gap-1.5 text-sm text-white/60"><Icon name="code" className="h-3.5 w-3.5 flex-none" />{tr(p.type)}</p>}
          </div>
        </div>
        {pics.length > 1 && <div className="hidden gap-2 overflow-x-auto border-b border-white/10 px-5 py-3 sm:flex sm:px-7">
          {pics.map((u, j) => <button key={u + j} aria-label={`${j + 1}`} onClick={() => setI(j)} className={`h-14 w-24 flex-none overflow-hidden rounded-lg border-2 transition ${j === i ? 'border-ac' : 'border-transparent opacity-60 hover:opacity-100'}`}><img src={u} alt="" loading="lazy" className="h-full w-full object-cover object-top" /></button>)}
        </div>}
      </div>

      <div className={`flex-1 overflow-y-auto px-5 py-6 sm:px-7 ${SCROLL}`}>
        {facts.length > 0 && <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">{facts.map(([h, v]) => <div key={h} className="rounded-xl border border-white/10 bg-white/5 p-3"><small className="block text-[11px] uppercase tracking-wide text-white/45">{h}</small><b className="mt-0.5 block text-sm font-medium">{v}</b></div>)}</div>}
        {x('desc') && <p className="whitespace-pre-line text-white/75">{x('desc')}</p>}
        {blocks.length > 0 && <div className="mt-6 grid gap-5 sm:grid-cols-2">{blocks.map(([h, items]) => (
          <div key={h} className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <b className="text-xs uppercase tracking-widest text-white/45">{h}</b>
            <ul className="mt-3 grid gap-2.5">{items.map((s, k) => <li key={k} className="flex items-start gap-3 text-sm text-white/85"><Icon name="check" className="mt-0.5 h-4 w-4 flex-none text-ac2" /><span>{s}</span></li>)}</ul>
          </div>))}</div>}
        {result && <div className="mt-5 rounded-2xl border border-ac/40 bg-ac/10 p-4"><small className="text-[11px] uppercase tracking-widest text-ac2">{L('Результат', 'Result')}</small><p className="mt-1 text-lg font-semibold">{result}</p></div>}
        {tech.length > 0 && <div className="mt-6"><b className="text-xs uppercase tracking-widest text-white/45">{t('project.tech')}</b><div className="mt-3 flex flex-wrap gap-2">{tech.map(s => <span key={s} className="rounded-full border border-ac/30 bg-ac/10 px-3.5 py-1.5 text-sm text-ac2">{s}</span>)}</div></div>}
      </div>

      <div className="flex flex-none flex-col gap-3 border-t border-white/10 bg-[#0a1226] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-5">
        <div className="min-w-0">
          <b className="block">{L('Нужен похожий проект?', 'Need a similar project?')}</b>
          <small className="text-white/50">{L('Оценим сроки и стоимость бесплатно', 'We will estimate time and cost for free')}</small>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {url && <a className="btn-ghost flex-1 gap-2 px-5 sm:flex-none" href={url} target="_blank" rel="noopener noreferrer">{L('Открыть сайт', 'Open site')}<Icon name="arrowRight" className="h-4 w-4 -rotate-45" /></a>}
          <Link className="btn flex-1 gap-2 px-6 sm:flex-none" to={`/contacts?plan=${encodeURIComponent((lang === 'en' ? 'Project: ' : 'Проект: ') + title)}`} onClick={onClose}>{L('Обсудить проект', 'Discuss a project')}<Icon name="arrowRight" className="h-4 w-4" /></Link>
        </div>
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
        <div className="card-grid grid gap-4 sm:grid-cols-2">
          {list.map(p => (
            <button key={p.id} onClick={() => onOpen(p)} className="card group relative overflow-hidden !p-0 text-left">
              <div className="relative aspect-video bg-gradient-to-br from-[#10204a] to-[#05070d]">
                {safeUrl(p.image) ? <img src={safeUrl(p.image)} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" /> : <div className="grid h-full place-items-center text-xs text-white/30">{t('common.preview')}</div>}
                {p.placeholder && <Badge />}
              </div>
              <div className="p-4"><b className="block">{tr(p.title)}</b><small className="text-ac2">{tr(p.type)}</small></div>
            </button>))}
        </div>) : <p className="text-white/60">{t('project.none')}</p>}
    </Modal>
  );
}