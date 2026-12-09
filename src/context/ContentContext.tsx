import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { emptyContent, type Content } from '../data/types';
import defaults from '../data/defaults.json';
import { API, getContent } from '../lib/api';
const base: Content = { ...emptyContent, ...(defaults as unknown as Partial<Content>) };
interface Ctx { content: Content; loading: boolean }
const C = createContext<Ctx>({ content: base, loading: false });
export const useContent = () => useContext(C);
export function ContentProvider({ children }: { children: ReactNode }) {
  const [s, set] = useState<Ctx>({ content: base, loading: !!API });
  useEffect(() => {
    if (!API) return;                                    // design mode: built-in content only
    getContent()
      .then(c => set({ content: { ...base, ...c, settings: { ...base.settings, ...c.settings } }, loading: false }))
      .catch(() => set({ content: base, loading: false })); // server down: keep the built-in design content, no error banner
  }, []);
  return <C.Provider value={s}>{children}</C.Provider>;
}
