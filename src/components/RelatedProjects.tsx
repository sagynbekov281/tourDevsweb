import { useState } from 'react';
import { ProjectDetail, ProjectList } from './ProjectDialogs';
import type { Item } from '../data/types';
// "projects of this partner / service" window; clicking a project there opens its details on top
export default function RelatedProjects({ title, list, onClose }: { title: string; list: Item[]; onClose: () => void }) {
  const [open, setOpen] = useState<Item | null>(null);
  return <><ProjectList title={title} list={list} onClose={onClose} onOpen={setOpen} />{open && <ProjectDetail p={open} onClose={() => setOpen(null)} />}</>;
}
