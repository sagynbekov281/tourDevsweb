import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
// Header of an inner page: breadcrumb, big title, short intro, optional buttons. Every page passes its own title/intro.
export default function PageHero({ title, sub, children }: { title: string; sub?: string; children?: ReactNode }) {
  return (
    <header className="page-hero relative overflow-hidden px-6 pb-6 pt-10 md:px-8 md:pt-16">
      <div aria-hidden className="hero-aurora pointer-events-none absolute left-1/2 top-0 h-72 w-[640px] -translate-x-1/2 rounded-full bg-ac/20 blur-[110px]" />
      <div className="relative mx-auto max-w-6xl">
        <nav className="mb-5 text-xs text-white/50"><Link to="/" className="hover:text-ac2">ИП Аманбаев</Link> / <span className="text-white/80">{title}</span></nav>
        <h1 className="rise max-w-3xl text-4xl font-extrabold uppercase italic leading-tight md:text-6xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-base text-white/70 md:text-lg">{sub}</p>}
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  );
}
