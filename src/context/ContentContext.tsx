import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { emptyContent, type Content } from '../data/types';
import defaults from '../data/defaults.json';
import { API, getContent } from '../lib/api';
const base: Content = { ...emptyContent, ...(defaults as unknown as Partial<Content>) };
// Projects / partners / reviews / FAQ must never disappear from the page: while the backend has no real published records,
// clearly marked placeholder cards ("Заглушка") from defaults.json are shown. Set to false before the public launch to hide them instead.
export const SHOW_PLACEHOLDERS = true;
const OPTIONAL = ['project', 'partner', 'review', 'faq'] as const;
interface Ctx { content: Content; loading: boolean }
const C = createContext<Ctx>({ content: base, loading: false });
export const useContent = () => useContext(C);
export function ContentProvider({ children }: { children: ReactNode }) {
  const [s, set] = useState<Ctx>({ content: base, loading: !!API });
  useEffect(() => {
    if (!API) return;                                    // design mode: built-in content only
    getContent()
      .then(c => {
        const merged: Content = { ...base, ...c, settings: { ...base.settings, ...c.settings } };
        OPTIONAL.forEach(k => { if (SHOW_PLACEHOLDERS && !(c[k] && c[k].length)) merged[k] = base[k]; else merged[k] = c[k] || []; });
        set({ content: merged, loading: false });
      })
      .catch(() => set({ content: base, loading: false })); // server down: keep the built-in design content, no error banner
  }, []);
  return <C.Provider value={s}>{children}</C.Provider>;
}
