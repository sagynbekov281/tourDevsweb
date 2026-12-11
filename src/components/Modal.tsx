import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTx } from '../hooks/useTx';
export const SCROLL = '[scrollbar-width:thin] [scrollbar-color:#2b3b69_transparent] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#2b3b69] [&::-webkit-scrollbar-track]:bg-transparent';
// Generic dialog: closes on Esc, on click outside and on ×; locks page scroll while open.
// `bare` = no padding / own close button: the children build the whole card (image on top, scrolling body, fixed footer).
export default function Modal({ onClose, title, wide, bare, children }: { onClose: () => void; title: string; wide?: boolean; bare?: boolean; children: ReactNode }) {
  const { t } = useTx();
  const close = useRef(onClose); close.current = onClose;
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && close.current();
    window.addEventListener('keydown', k);
    const prev = document.body.style.overflow, gutter = document.documentElement.style.scrollbarGutter;
    document.documentElement.style.scrollbarGutter = 'stable';   // page does not jump sideways when its scrollbar disappears
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = prev; document.documentElement.style.scrollbarGutter = gutter; };
  }, []);
  // rendered into <body> (portal): no parent animation / transform can trap it under the header or shift its position
  return createPortal(
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/75 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label={title} onMouseDown={e => e.target === e.currentTarget && onClose()}>
      {bare
        ? <div className={`rise relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a1226] shadow-glowlg ${wide ? 'max-w-3xl' : 'max-w-2xl'}`}>{children}</div>
        : <div className={`rise relative max-h-[92dvh] w-full overflow-y-auto rounded-3xl border border-white/10 bg-gradient-to-br from-[#10204a] to-[#070a14] p-5 shadow-glowlg sm:p-8 ${SCROLL} ${wide ? 'max-w-4xl' : 'max-w-2xl'}`}>
            <button autoFocus onClick={onClose} aria-label={t('project.close', { defaultValue: 'Закрыть' })} className="sticky right-0 top-0 float-right -mr-1 -mt-1 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-black/60 text-xl hover:border-ac2">×</button>
            {children}
          </div>}
    </div>,
    document.body
  );
}
