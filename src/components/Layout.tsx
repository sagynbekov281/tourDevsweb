import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTx } from '../hooks/useTx';
import HomeLink from './HomeLink';
// Header menu as in the mockup. Projects / FAQ live on their own pages (see footer links).
const LINKS = [['/services', 'services'], ['/about', 'about'], ['/why', 'why'], ['/pricing', 'pricing'], ['/contacts', 'contacts']] as const;
const FOOT = [['/', 'home'], ...LINKS.slice(0, 1), ['/projects', 'projects'], ...LINKS.slice(1)] as const;
const SHOW_LANG_SWITCHER = false;           // language switcher is hidden for now; flip to true to bring it back
const LANGS = ['ru', 'ky', 'en'] as const;

function Header() {
  const { t, lang, content } = useTx();
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const { pathname } = useLocation();
  const phone = String(content.settings.phone || '');
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { const f = () => setSc(window.scrollY > 10); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  const cls = ({ isActive }: { isActive: boolean }) => `block py-3.5 text-[13px] lg:py-1 ${isActive ? 'text-ac2' : 'text-tx hover:text-ac2'}`;
  return (
    <header className={`fixed inset-x-0 top-0 z-30 transition-colors ${sc || open ? 'bg-bg/85 backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5">
        <HomeLink className="rounded-lg border border-white/15 bg-black px-4 py-2.5 font-logo text-sm font-semibold tracking-[.12em]">TURBODEVS</HomeLink>
        <div className="flex items-center gap-3">
          <nav aria-label="Main" className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-[72px] flex-col divide-y divide-line border-b border-line bg-[#070b16] px-5 pb-3 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:divide-y-0 lg:border-0 lg:bg-transparent lg:p-0`}>
            {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="block py-3.5 text-[13px] text-white hover:text-ac2 lg:py-1">{phone}</a>}
            {LINKS.map(([to, k]) => <NavLink key={to} to={to} className={cls}>{t(`nav.${k}`)}</NavLink>)}
          </nav>
          {SHOW_LANG_SWITCHER && (
            <div className="flex rounded-lg border border-line p-0.5" role="group" aria-label="Language">
              {LANGS.map(l => <button key={l} onClick={() => i18n.changeLanguage(l)} aria-pressed={lang === l} className={`min-h-9 min-w-9 rounded-md px-2 text-xs font-bold uppercase ${lang === l ? 'bg-ac text-white' : 'text-mut'}`}>{l}</button>)}
            </div>)}
          <button className="grid h-11 w-11 place-items-center rounded-lg border border-line lg:hidden" aria-label={t('nav.menu')} aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <span className="block h-0.5 w-5 bg-tx before:mb-1.5 before:block before:h-0.5 before:w-5 before:-translate-y-1.5 before:bg-tx after:mt-1.5 after:block after:h-0.5 after:w-5 after:translate-y-1.5 after:bg-tx" />
          </button>
        </div>
      </div>
    </header>
  );
}

function Seo() {
  const { t, S, content } = useTx();
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = S('metaTitle', 'seo.title');
    let m = document.querySelector('meta[name=description]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
    m.setAttribute('content', S('metaDesc', 'seo.desc'));
  }, [content, pathname, t]);   // eslint-disable-line
  return null;
}

export default function Layout() {
  const { t, tr, content } = useTx();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-ac focus:px-3 focus:py-2">Skip</a>
      <Seo /><Header />
      <main id="main" className="flex-1 pt-[72px]"><Outlet /></main>
      {pathname !== '/contacts' && <Link to="/contacts" className="btn fixed bottom-4 right-4 z-20 !rounded-full lg:hidden" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>{t('common.contactBtn')}</Link>}
      <footer className="border-t border-line px-5 py-6 text-center text-sm text-mut">
        <nav className="mb-2 flex flex-wrap justify-center gap-x-5 gap-y-1">{FOOT.map(([to, k]) => to === '/'
  ? <HomeLink key={to} className="hover:text-ac2">{t(`nav.${k}`)}</HomeLink>
  : <Link key={to} to={to} className="hover:text-ac2">{t(`nav.${k}`)}</Link>)}</nav>
      </footer>
    </div>
  );
}
