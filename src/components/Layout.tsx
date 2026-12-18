import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTx } from '../hooks/useTx';
import HomeLink from './HomeLink';
// Header menu as in the mockup: links inline on desktop, slide-out panel from the right on phones.
const LINKS = [['/services', 'services'], ['/about', 'about'], ['/why', 'why'], ['/pricing', 'pricing'], ['/contacts', 'contacts']] as const;
const FOOT = [['/', 'home'], ...LINKS.slice(0, 1), ['/projects', 'projects'], ...LINKS.slice(1)] as const;
const SHOW_LANG_SWITCHER = false;           // language switcher is hidden for now; flip to true to bring it back
const LANGS = ['ru', 'en'] as const;

function Header() {
  const { t, lang, content } = useTx();
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const [darkTheme, setDarkTheme] = useState(() => localStorage.getItem('turbo-theme') === 'dark');
  const { pathname } = useLocation();
  const phone = String(content.settings.phone || '');
  const tel = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : '';
  useEffect(() => {
    const theme = darkTheme ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('turbo-theme', theme);
  }, [darkTheme]);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { const f = () => setSc(window.scrollY > 10); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  const desk = ({ isActive }: { isActive: boolean }) => `block py-1 text-[13px] ${isActive ? 'text-ac2' : 'text-tx hover:text-ac2'}`;
  const side = ({ isActive }: { isActive: boolean }) => `block rounded-xl px-4 py-3 text-[15px] transition-colors ${isActive ? 'bg-ac text-white' : 'text-white/90 hover:bg-white/10'}`;
  const themeToggle = <button type="button" className="theme-toggle grid h-10 w-10 flex-none place-items-center rounded-full border transition-colors"
    aria-label={t(darkTheme ? 'theme.switchToLight' : 'theme.switchToDark')} title={t(darkTheme ? 'theme.switchToLight' : 'theme.switchToDark')}
    aria-pressed={darkTheme} onClick={() => setDarkTheme(value => !value)}>
    {darkTheme
      ? <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
      : <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M20.3 14.1A8.4 8.4 0 0 1 9.9 3.7 8.8 8.8 0 1 0 20.3 14.1Z" /></svg>}
  </button>;
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-30 transition-colors ${sc ? 'bg-white/90 shadow-[0_8px_30px_rgba(36,78,130,.08)] backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5">
          <HomeLink className="text-2xl font-extrabold tracking-tight text-[#111827] sm:text-[28px]">ИП Аманбаев</HomeLink>
          <div className="flex items-center gap-3">
            <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
              {phone && <a href={tel} className="block py-1 text-[13px] text-white hover:text-ac2">{phone}</a>}
              {LINKS.map(([to, k]) => <NavLink key={to} to={to} className={desk}>{t(`nav.${k}`)}</NavLink>)}
              {themeToggle}
            </nav>
            {SHOW_LANG_SWITCHER && (
              <div className="flex rounded-lg border border-line p-0.5" role="group" aria-label="Language">
                {LANGS.map(l => <button key={l} onClick={() => i18n.changeLanguage(l)} aria-pressed={lang === l} className={`min-h-9 min-w-9 rounded-md px-2 text-xs font-bold uppercase ${lang === l ? 'bg-ac text-white' : 'text-mut'}`}>{l}</button>)}
              </div>)}
            <span className="md:hidden">{themeToggle}</span>
            <button className="grid h-11 w-11 place-items-center rounded-full border border-white/30 md:hidden" aria-label={t('nav.menu')} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M5 8h14M5 12h14M5 16h14" /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* Outside <header>: its backdrop-blur would otherwise trap position:fixed children. Tap the dimmed part to close. */}
      <div aria-hidden onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 transition-[opacity,visibility] duration-300 md:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`} />
      <aside id="mobile-menu" aria-label="Menu" aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(72vw,320px)] flex-col overflow-y-auto bg-gradient-to-b from-[#052a63] to-[#031636] px-4 pb-8 pt-5 shadow-2xl transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none md:hidden ${open ? 'visible translate-x-0' : 'invisible translate-x-full'}`}>
        <button className="mb-6 grid h-11 w-11 place-items-center rounded-full text-white/90 hover:bg-white/10" aria-label="Close" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <nav aria-label="Mobile" className="flex flex-col gap-1.5">
          {phone && <a href={tel} className="block rounded-xl px-4 py-3 text-[15px] text-white hover:bg-white/10">{phone}</a>}
          {LINKS.map(([to, k]) => <NavLink key={to} to={to} className={side} onClick={() => setOpen(false)}>{t(`nav.${k}`)}</NavLink>)}
        </nav>
      </aside>
    </>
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
  const { t } = useTx();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded focus:bg-ac focus:px-3 focus:py-2">Skip</a>
      <Seo /><Header />
      <main id="main" className="flex-1 pt-[72px]"><Outlet /></main>
      <footer className="border-t border-line px-5 py-6 text-center text-sm text-mut">
        <nav className="mb-2 flex flex-wrap justify-center gap-x-5 gap-y-1">{FOOT.map(([to, k]) => to === '/'
          ? <HomeLink key={to} className="hover:text-ac2">{t(`nav.${k}`)}</HomeLink>
          : <Link key={to} to={to} className="hover:text-ac2">{t(`nav.${k}`)}</Link>)}</nav>
      </footer>
    </div>
  );
}