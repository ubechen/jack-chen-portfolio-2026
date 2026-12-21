import type { StudioView } from '@/content/studioRoutes';

export type Entry = '3d_studio' | 'site_menu' | 'traditional_home' | 'ask_jack' | 'direct_link';
type EventName =
  | 'studio_open'
  | 'studio_tab_view'
  | 'workshop_open'
  | 'workshop_resource_view'
  | 'workshop_resource_preview'
  | 'workshop_download_click'
  | 'workshop_service_view'
  | 'workshop_case_click'
  | 'workshop_contact_click'
  | 'workshop_contact_submit_success';

// Local only. An approved analytics adapter can subscribe without access to any draft data.
export function record(event_name: EventName, source: Entry, page_type: StudioView, id?: string) {
  const detail = {
    event_name,
    source,
    page_type,
    timestamp: new Date().toISOString(),
    ...(id && (page_type === 'resources' ? { resource_id: id } : { service_id: id })),
  };
  window.dispatchEvent(new CustomEvent('campus:studio', { detail }));
}
