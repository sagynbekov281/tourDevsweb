import { useState } from 'react';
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
// Home: staggered cards like the design. Services page (`detailed`): big cards with the list of what is included and a "view projects" button.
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
  'Серверы и хостинг': SERVICE_IMAGES[7],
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
  'Серверы и хостинг': FaServer,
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
  return (
    <Section id="services" title={detailed ? undefined : S('servicesTitle', 'sections.servicesTitle')}>
      {detailed ? (
        <div className="card-grid grid gap-5 md:grid-cols-2">
          {content.service.length ? content.service.map((s, i) => {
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
                      <div><b className="text-xl">{tr(s.title)}</b><p className="mt-1 text-sm text-white/65">{tr(s.text)}</p></div>
                    </div>
                    {feats.length > 0 && <div className="mt-5"><b className="text-xs uppercase tracking-wide text-white/45">{t('extra.features')}</b>
                      <ul className="mt-2 grid gap-2">{feats.map((f, k) => <li key={k} className="flex items-start gap-2.5 text-sm text-white/85"><span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#1f6bff]"><FaCheck className="h-3 w-3" aria-hidden="true" /></span>{f}</li>)}</ul></div>}
                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                      {cnt > 0 && <button className="btn-ghost !min-h-[42px] text-sm" onClick={() => setSel(s)}>{t('extra.viewProjects')} · {cnt}</button>}
                    </div>
                  </div>
                </div>
              </Reveal>);
          }) : <Empty />}
        </div>
      ) : (
        <div className="card-grid mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.service.length ? content.service.map((s, i) => {
            const blue = i % 2 === 0, clickable = rel(s).length > 0;
            const ServiceGlyph = serviceIconFor(tr(s.title), s.icon, i);
            return (
              <Reveal key={s.id} delay={i * 90} className={`lg:[&:nth-child(3n+2)]:-translate-y-6 ${content.service.length % 3 === 1 && i === content.service.length - 1 ? 'sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:col-start-2 lg:w-full' : ''}`}>
                <div role={clickable ? 'button' : undefined} tabIndex={clickable ? 0 : undefined} aria-label={clickable ? `${t('project.related')}: ${tr(s.title)}` : undefined}
                  onClick={() => clickable && setSel(s)} onKeyDown={e => { if (clickable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setSel(s); } }}
                  className={`group service-card h-full transition-all duration-300 hover:[translate:0_-6px] ${clickable ? 'cursor-pointer' : ''} ${blue ? 'card-blue' : 'card-dark hover:border-ac/60'}`}>
                  <div className="service-card-image relative h-40 overflow-hidden bg-black/20 sm:h-44">
                    <Pic srcs={imageFor(s, i)} alt={tr(s.title)} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                  </div>
                  <div className="service-card-content flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <b className="text-[15px] font-semibold leading-snug">{tr(s.title)}</b>
                      <span className={`grid h-9 w-9 flex-none place-items-center rounded-lg transition duration-300 group-hover:rotate-12 group-hover:scale-110 ${blue ? 'bg-black' : 'bg-ac'} text-white`}><ServiceGlyph className="h-4 w-4" aria-hidden="true" /></span>
                    </div>
                    <p className="mt-10 text-xs leading-relaxed text-white/75">{tr(s.text)}</p>
                  </div>
                </div>
              </Reveal>);
          }) : <Empty />}
        </div>)}
      {sel && <RelatedProjects title={tr(sel.title)} list={rel(sel)} onClose={() => setSel(null)} />}
    </Section>
  );
}
