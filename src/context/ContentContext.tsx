import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { emptyContent, type Content } from '../data/types';
import defaults from '../data/defaults.json';
import { API, getContent } from '../lib/api';
const base: Content = { ...emptyContent, ...(defaults as unknown as Partial<Content>) };
const CONTACT_UPDATES = [
  ['phone', '+996 555 922 522', 'phone'],
  ['address', 'Город Бишкек, Улица Красная, 8 а/б', 'address'],
  ['hours', '10:00-20:00', 'hours'],
  ['socials', 'instagram|@turbodevs.io|\ntelegram|@altynbekovz|', 'socials'],
  ['socials', 'instagram|@ihsan_it_academy|https://www.instagram.com/ihsan_it_academy/', 'socials']
] as const;
const mergeSettings = (settings: Record<string, any> = {}) => {
  const merged = { ...base.settings, ...settings };
  // Replace only bundled legacy defaults; custom values saved in the admin remain unchanged.
  CONTACT_UPDATES.forEach(([key, legacy, fallback]) => {
    if (merged[key] === legacy) merged[key] = base.settings[fallback];
  });
  return merged;
};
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
        const merged: Content = { ...base, ...c, settings: mergeSettings(c.settings) };
        OPTIONAL.forEach(k => { if (SHOW_PLACEHOLDERS && !(c[k] && c[k].length)) merged[k] = base[k]; else merged[k] = c[k] || []; });
        set({ content: merged, loading: false });
      })
      .catch(() => set({ content: base, loading: false })); // server down: keep the built-in design content, no error banner
  }, []);
  return <C.Provider value={s}>{children}</C.Provider>;
}
