export type Item = Record<string, any> & { id: string };
export interface Content {
  settings: Record<string, any>;
  service: Item[]; stat: Item[]; why: Item[]; callout: Item[]; stage: Item[]; tool: Item[];
  plan: Item[]; project: Item[]; partner: Item[]; review: Item[]; faq: Item[];
}
export const emptyContent: Content = { settings: {}, service: [], stat: [], why: [], callout: [], stage: [], tool: [], plan: [], project: [], partner: [], review: [], faq: [] };
