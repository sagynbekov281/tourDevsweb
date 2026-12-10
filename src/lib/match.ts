import type { Item } from '../data/types';
// Projects are linked to a partner / service by NAME: in the admin, a project has fields "partner" and "service"
// (the same text as the partner's / service's name; several names separated by commas).
const n = (s: string) => s.trim().toLowerCase();
export const projectsFor = (projects: Item[], field: 'partner' | 'service', name: string, tr: (v: any) => string) =>
  projects.filter(p => tr(p[field]).split(',').some(x => n(x) && n(x) === n(name)));
