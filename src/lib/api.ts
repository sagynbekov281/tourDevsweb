import type { Content } from '../data/types';
const DEFAULT_API = import.meta.env.DEV ? '' : 'https://turbodevsback.onrender.com';
// An explicit VITE_API_URL can point to a different backend; local design mode remains available during development.
export const API = ((import.meta.env.VITE_API_URL as string | undefined) || DEFAULT_API).replace(/\/$/, '');
export async function getContent(): Promise<Content> {
  const r = await fetch(`${API}/api/content`, { cache: 'no-store' });
  if (!r.ok) throw new Error('content');
  return r.json();
}
export async function sendLead(d: Record<string, unknown>) {
  if (!API) throw new Error('demo');
  const r = await fetch(`${API}/api/leads`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
  if (!r.ok) throw new Error('lead');
}
// only allow http(s) URLs for images/links coming from the CMS
export const safeUrl = (u?: string) => (/^https?:\/\//.test(u || '') ? (u as string) : '');
