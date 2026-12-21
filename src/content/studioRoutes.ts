export const studioPaths = {
  studio: '/studio',
  workshop: '/workshop',
  resources: '/workshop/resources',
  services: '/workshop/services',
  contact: '/workshop/services/contact',
} as const;
export type StudioView = keyof typeof studioPaths;
export type WorkshopSection = Exclude<StudioView, 'contact'> | 'lab';
export const viewAt = (path: string) =>
  (Object.keys(studioPaths) as StudioView[]).find(
    (key) => studioPaths[key] === path.replace(/\/$/, ''),
  );
declare const __WORKSHOP_ASSETS__: string[];
export const hasAsset = (name: string) =>
  typeof __WORKSHOP_ASSETS__ !== 'undefined' && __WORKSHOP_ASSETS__.includes(name);
export const packaging = {
  id: 'chatgpt-packaging',
  file: 'chatgpt-packaging.pdf',
  coverImage: 'chatgpt-packaging.webp',
  status: 'published' as 'draft' | 'published',
};
export const available = (resource: typeof packaging) =>
  resource.status === 'published' && hasAsset(resource.file);
