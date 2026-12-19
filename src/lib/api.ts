import type { Content } from '../data/types';
const DEFAULT_API = 'https://turbodevsback.onrender.com';
// In development the configured backend is reached through Vite's same-origin proxy.
const CONFIGURED_API = import.meta.env.VITE_API_URL as string | undefined;
export const API = import.meta.env.DEV ? '' : (CONFIGURED_API || DEFAULT_API).replace(/\/$/, '');
export const API_ENABLED = import.meta.env.DEV ? Boolean(CONFIGURED_API) : Boolean(API);
export async function getContent(): Promise<Content> {
  const r = await fetch(`${API}/api/content`, { cache: 'no-store' });
  if (!r.ok) throw new Error('content');
  return r.json();
}
export async function sendLead(d: Record<string, unknown>) {
  if (!API_ENABLED) throw new Error('demo');
  const r = await fetch(`${API}/api/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
  if (!r.ok) throw new Error('lead');
}
// only allow http(s) URLs for images/links coming from the CMS
export const safeUrl = (u?: string) => (/^https?:\/\//.test(u || '') ? (u as string) : '');
