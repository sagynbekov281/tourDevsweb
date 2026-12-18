import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTx } from '../hooks/useTx';
export function Section({ id, title, sub, alt, left, children }: { id?: string; title?: string; sub?: string; alt?: boolean; left?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`rise py-14 md:py-20 ${alt ? 'bg-card/50' : ''}`}>
      <div className="mx-auto max-w-[1180px] px-6 md:px-8">
        {title && <h2 className={`h2 ${left ? '!text-left' : ''}`}>{title}</h2>}
        {sub && <p className={`-mt-6 mb-10 max-w-2xl whitespace-pre-line text-sm text-white md:text-base ${left ? '' : 'mx-auto text-center'}`}>{sub}</p>}
        {children}
      </div>
    </section>
  );
}
export function Empty() { const { t } = useTx(); return <div className="col-span-full rounded-2xl border border-dashed border-line p-6 text-center text-mut">{t('common.empty')}</div>; }
export function PageHead({ title }: { title: string }) {
  return <div className="mx-auto max-w-6xl px-5 pt-10 text-sm text-mut"><Link to="/" className="hover:text-ac2">ИП Аманбаев</Link> / {title}</div>;
}
export const lines = (s: string) => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
// "*word*" in an admin text is highlighted in blue
export function Hl({ text }: { text: string }) {
  return <>{String(text || '').split(/\*(.+?)\*/g).map((p, i) => (i % 2 ? <span key={i} className="text-ac2">{p}</span> : p))}</>;
}
export const isInternal = (u: string) => u.startsWith('/');

// marks editorial placeholders (items with placeholder: '1') so a made-up project/partner/review is never presented as real
export function Badge() {
  const { t } = useTx();
  return <span className="absolute right-3 top-3 z-10 rounded-full border border-dashed border-white/30 bg-black/60 px-2 py-0.5 text-[10px] uppercase tracking-wide text-white/60">{t('common.placeholder')}</span>;
}
