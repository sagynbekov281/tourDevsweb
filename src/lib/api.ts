import type { Content } from '../data/types';
// Empty VITE_API_URL = "design mode": the site shows built-in content from data/defaults.json and never calls a server.
export const API = ((import.meta.env.VITE_API_URL as string | undefined) || '').replace(/\/$/, '');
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
