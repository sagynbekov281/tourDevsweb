import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { IconType } from 'react-icons';
import {
  FaBarcode,
  FaCashRegister,
  FaCheck,
  FaDiagramProject,
  FaDoorClosed,
  FaDownload,
  FaGear,
  FaGlobe,
  FaHeadset,
  FaMagnifyingGlassChart,
  FaMobileScreenButton,
  FaServer,
  FaStore,
  FaVideo,
  FaWindows
} from 'react-icons/fa6';
import { Section, Empty, lines } from '../ui';
import Reveal from '../Reveal';
import RelatedProjects from '../RelatedProjects';
import { projectsFor } from '../../lib/match';
import { useTx } from '../../hooks/useTx';
import Pic from '../Pic';
import type { Item } from '../../data/types';
// Home: four compact cards. The detailed services page keeps images, feature lists, and related projects.
const SERVICE_IMAGES = [
  '/services/mobile.webp',
  '/services/landing.webp',
  '/services/store.webp',
  '/services/support.webp',
  '/services/seo.webp',
  '/services/automation.webp',
  '/services/kkm.webp',
  '/services/software.webp',
  '/services/windows.webp',
  '/services/cctv.webp',
  '/services/access.webp',
  '/services/equipment.webp'
];
const SERVICE_IMAGES_BY_TITLE: Record<string, string> = {
  'Мобильные приложения': SERVICE_IMAGES[0],
  'Сайт-визитка и корпоративный сайт': SERVICE_IMAGES[1],
  'Landing Page / Сайт-Визитка': SERVICE_IMAGES[1],
  'Корпоративный Вебсайт': SERVICE_IMAGES[1],
  'Интернет-Магазин': SERVICE_IMAGES[2],
  'Техническая Поддержка': SERVICE_IMAGES[3],
  'Сервер баз данных': '/services/database-server.jpg',
  'SEO-Оптимизация': SERVICE_IMAGES[4],
  '1С и автоматизация бизнеса': SERVICE_IMAGES[5],
  'Онлайн-ККМ и NewCas': SERVICE_IMAGES[6],
  'Установка программ и техподдержка': SERVICE_IMAGES[7],
  'Установка и переустановка Windows': SERVICE_IMAGES[8],
  'Системы видеонаблюдения': SERVICE_IMAGES[9],
  'Турникеты и шлагбаумы': SERVICE_IMAGES[10],
  'Торговое и кассовое оборудование': SERVICE_IMAGES[11]
};
const SERVICE_ICONS: Record<string, IconType> = {
  mobile: FaMobileScreenButton,
  page: FaGlobe,
  store: FaStore,
  headset: FaHeadset,
  seo: FaMagnifyingGlassChart,
  automation: FaDiagramProject,
  register: FaCashRegister,
  download: FaDownload,
  windows: FaWindows,
  surveillance: FaVideo,
  access: FaDoorClosed,
  equipment: FaBarcode,
  server: FaServer,
  cart: FaStore,
  support: FaHeadset,
  building2: FaDiagramProject,
  computer: FaWindows,
  camera: FaVideo,
  shield: FaDoorClosed
};
const SERVICE_ICON_BY_TITLE: Record<string, IconType> = {
  'Мобильные приложения': FaMobileScreenButton,
  'Сайт-визитка и корпоративный сайт': FaGlobe,
  'Landing Page / Сайт-Визитка': FaGlobe,
  'Корпоративный Вебсайт': FaGlobe,
  'Интернет-Магазин': FaStore,
  'Сервер баз данных': FaServer,
  'Техническая Поддержка': FaHeadset,
  'SEO-Оптимизация': FaMagnifyingGlassChart,
  '1С и автоматизация бизнеса': FaDiagramProject,
  'Онлайн-ККМ и NewCas': FaCashRegister,
  'Установка программ и техподдержка': FaDownload,
  'Установка и переустановка Windows': FaWindows,
  'Системы видеонаблюдения': FaVideo,
  'Турникеты и шлагбаумы': FaDoorClosed,
  'Торговое и кассовое оборудование': FaBarcode
};
const SERVICE_ICON_ORDER = [
  FaMobileScreenButton,
  FaGlobe,
  FaStore,
  FaServer,
  FaHeadset,
  FaMagnifyingGlassChart,
  FaDiagramProject,
  FaCashRegister,
  FaDownload,
  FaWindows,
  FaVideo,
  FaDoorClosed,
  FaBarcode
];
function serviceIconFor(title: string, name: string | undefined, index: number): IconType {
  return SERVICE_ICON_BY_TITLE[title] || SERVICE_ICON_ORDER[index] || SERVICE_ICONS[name || ''] || FaGear;
}
export default function Services({ detailed }: { detailed?: boolean }) {
  const { t, tr, S, content } = useTx();
  const [sel, setSel] = useState<Item | null>(null);
  const rel = (s: Item) => projectsFor(content.project, 'service', tr(s.title), tr);
  const imageFor = (s: Item, i: number) => [tr(s.image), SERVICE_IMAGES_BY_TITLE[tr(s.title)] || SERVICE_IMAGES[i % SERVICE_IMAGES.length]];
  const services = detailed ? content.service : content.service.slice(0, 4);
  return (
    <Section id="services" title={detailed ? undefined : S('servicesTitle', 'sections.servicesTitle')}>
      {detailed ? (
        <div className="card-grid service-detail-grid grid items-stretch gap-5 md:grid-cols-2">
          {services.length ? services.map((s, i) => {
            const cnt = rel(s).length, feats = lines(tr(s.features));
            const ServiceGlyph = serviceIconFor(tr(s.title), s.icon, i);
            return (
              <Reveal key={s.id} delay={i * 80} className="h-full">
                <div className="card service-detail-card flex h-full flex-col">
                  <div className="service-card-image relative h-44 overflow-hidden bg-black/20">
                    <Pic srcs={imageFor(s, i)} alt={tr(s.title)} className="h-full w-full object-cover" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                  </div>
                  <div className="service-card-content flex flex-1 flex-col">
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-ac text-white"><ServiceGlyph className="h-6 w-6" aria-hidden="true" /></span>
                      <div><b className="text-xl">{tr(s.title)}</b><p className="mt-1 text-[15px] text-white/65">{tr(s.text)}</p></div>
                    </div>
                    {feats.length > 0 && <div className="mt-5"><b className="text-xs uppercase tracking-wide text-white/45">{t('extra.features')}</b>
                      <ul className="mt-2 grid gap-2">{feats.map((f, k) => <li key={k} className="flex items-start gap-2.5 text-[15px] text-white/85"><span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#1f6bff]"><FaCheck className="h-3 w-3" aria-hidden="true" /></span>{f}</li>)}</ul></div>}
                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                      {cnt > 0 && <button className="btn-ghost !min-h-[42px] text-sm" onClick={() => setSel(s)}>{t('extra.viewProjects')} · {cnt}</button>}
                    </div>
                  </div>
                </div>
              </Reveal>);
          }) : <Empty />}
        </div>
      ) : (
        <div className="card-grid service-home-grid mx-auto grid max-w-[1180px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.length ? services.map((s, i) => {
            const blue = i % 2 === 0, clickable = rel(s).length > 0;
            const ServiceGlyph = serviceIconFor(tr(s.title), s.icon, i);
            return (
              <Reveal key={s.id} delay={i * 90} className="h-full">
                <div role={clickable ? 'button' : undefined} tabIndex={clickable ? 0 : undefined} aria-label={clickable ? `${t('project.related')}: ${tr(s.title)}` : undefined}
                  onClick={() => clickable && setSel(s)} onKeyDown={e => { if (clickable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setSel(s); } }}
                  className={`group service-card service-home-card flex h-full flex-col text-left transition-all duration-300 hover:[translate:0_-6px] ${clickable ? 'cursor-pointer' : ''} ${blue ? 'card-blue' : 'card-dark hover:border-ac/60'}`}>
                  <div className="service-home-card-content flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <span className={`grid h-11 w-11 flex-none place-items-center rounded-xl transition duration-300 group-hover:rotate-6 group-hover:scale-105 ${blue ? 'bg-white/15' : 'bg-ac/10'} ${blue ? 'text-white' : 'text-ac'}`}><ServiceGlyph className="h-5 w-5" aria-hidden="true" /></span>
                      <span className={`grid h-8 w-8 flex-none place-items-center rounded-full transition group-hover:translate-x-1 ${blue ? 'bg-white/15 text-white' : 'bg-ac/10 text-ac'}`}><span aria-hidden="true">→</span></span>
                    </div>
                    <b className="mt-5 text-[15px] font-semibold leading-snug">{tr(s.title)}</b>
                    <p className="mt-2 text-xs leading-relaxed">{tr(s.text)}</p>
                  </div>
                </div>
              </Reveal>);
          }) : <Empty />}
        </div>)}
      {!detailed && <div className="mt-7 text-center"><Link className="btn-ghost" to="/services">{t('common.allServices')}</Link></div>}
      {sel && <RelatedProjects title={tr(sel.title)} list={rel(sel)} onClose={() => setSel(null)} />}
    </Section>
  );
}
