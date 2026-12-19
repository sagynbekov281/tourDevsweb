import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { emptyContent, type Content } from '../data/types';
import defaults from '../data/defaults.json';
import { API, API_ENABLED, getContent } from '../lib/api';
const base: Content = { ...emptyContent, ...(defaults as unknown as Partial<Content>), partner: [], review: [] };
const DEFAULT_SERVICES_BY_TITLE = new Map(
  base.service.map(service => [String(service.title || '').trim().toLowerCase(), service] as const)
);
const INSTAGRAM_URL = 'https://www.instagram.com/omurbek_amanbaev.ai?gwpx=bDlma2xpMzE3anJr';
const CONTACT_UPDATES = [
  ['phone', '+996 555 922 522', 'phone'],
  ['phone', '0555 059 303', 'phone'],
  ['address', 'Город Бишкек, Улица Красная, 8 а/б', 'address'],
  ['hours', '10:00-20:00', 'hours'],
  ['socials', 'instagram|@turbodevs.io|\ntelegram|@altynbekovz|', 'socials'],
  ['socials', 'instagram|@ihsan_it_academy|https://www.instagram.com/ihsan_it_academy/', 'socials'],
  ['socials', 'instagram|@ihsan_it_academy|https://www.instagram.com/ihsan_it_academy/\ntelegram|@ihsan_it_academy|', 'socials']
] as const;
const mergeSettings = (settings: Record<string, any> = {}) => {
  const merged = { ...base.settings, ...settings };
  // Replace only bundled legacy defaults; custom values saved in the admin remain unchanged.
  CONTACT_UPDATES.forEach(([key, legacy, fallback]) => {
    if (merged[key] === legacy) merged[key] = base.settings[fallback];
  });
  merged.socials = String(merged.socials || '').split('\n').map(line => {
    const [type, label, url] = line.split('|').map(value => value.trim());
    if (type !== 'instagram' || !/omurbek_amanbaev(?:\.ai)?/i.test(`${label || ''} ${url || ''}`)) return line;
    return `instagram|@omurbek_amanbaev.ai|${INSTAGRAM_URL}`;
  }).join('\n');
  return merged;
};
// Placeholders are retained for projects and FAQ; partner and review sections stay hidden until real records are added.
export const SHOW_PLACEHOLDERS = true;
const OPTIONAL = ['project', 'partner', 'review', 'faq'] as const;
const HIDE_EMPTY_PLACEHOLDERS: readonly string[] = ['partner', 'review'];
interface Ctx { content: Content; loading: boolean }
const C = createContext<Ctx>({ content: base, loading: false });
export const useContent = () => useContext(C);
export function ContentProvider({ children }: { children: ReactNode }) {
  const [s, set] = useState<Ctx>({ content: base, loading: API_ENABLED });
  useEffect(() => {
    if (!API_ENABLED) return;                            // design mode: built-in content only
    let disposed = false, hasLoaded = false, revision = 0, timer: number | undefined;
    const refresh = async () => {
      const currentRevision = ++revision;
      try {
        const c = await getContent();
        if (disposed || currentRevision !== revision) return;
        const merged: Content = { ...base, ...c, settings: mergeSettings(c.settings) };
        merged.service = merged.service.map(service => {
          const fallback = DEFAULT_SERVICES_BY_TITLE.get(String(service.title || '').trim().toLowerCase());
          if (!fallback) return service;
          return {
            ...fallback,
            ...service,
            text: service.text || fallback.text,
            features: service.features || fallback.features
          };
        });
        OPTIONAL.forEach(k => {
          const records = c[k] || [];
          if (HIDE_EMPTY_PLACEHOLDERS.includes(k)) merged[k] = records.filter(record => !record.placeholder);
          else if (SHOW_PLACEHOLDERS && !records.length) merged[k] = base[k];
          else merged[k] = records;
        });
        hasLoaded = true;
        set({ content: merged, loading: false });
      } catch {
        if (!disposed && !hasLoaded) {
          hasLoaded = true;
          set({ content: base, loading: false });
        }
      }
    };
    const scheduleRefresh = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { void refresh(); }, 100);
    };
    void refresh();
    const updates = new EventSource(`${API}/api/updates`);
    updates.addEventListener('content', scheduleRefresh);
    return () => {
      disposed = true;
      updates.close();
      window.clearTimeout(timer);
    };
  }, []);
  return <C.Provider value={s}>{children}</C.Provider>;
}
