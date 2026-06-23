export const STORAGE_KEY_HOST = 'ts_host_url';
export const STORAGE_KEY_WORKSHEET = 'ts_worksheet_id';
export const STORAGE_KEY_MODE = 'ts_embed_mode';
export const STORAGE_KEY_SEARCH_BAR_MODE = 'ts_home_search_bar_mode';
export const STORAGE_KEY_SHOW_NAV = 'ts_show_primary_navbar';

export type EmbedMode = 'spotter' | 'app';
export type HomeSearchBarMode = 'objectSearch' | 'aiAnswer';

export function getSavedSearchBarMode(): HomeSearchBarMode {
  return (
    (localStorage.getItem(STORAGE_KEY_SEARCH_BAR_MODE) as HomeSearchBarMode) ||
    'objectSearch'
  );
}

export function saveSearchBarMode(mode: HomeSearchBarMode): void {
  localStorage.setItem(STORAGE_KEY_SEARCH_BAR_MODE, mode);
}

export function getSavedShowPrimaryNavbar(): boolean {
  const v = localStorage.getItem(STORAGE_KEY_SHOW_NAV);
  return v === null ? true : v === 'true';
}

export function saveShowPrimaryNavbar(show: boolean): void {
  localStorage.setItem(STORAGE_KEY_SHOW_NAV, String(show));
}

export function getSavedHost(): string {
  return localStorage.getItem(STORAGE_KEY_HOST) || '';
}

export function getSavedWorksheetId(): string {
  return localStorage.getItem(STORAGE_KEY_WORKSHEET) || '';
}

export function getSavedMode(): EmbedMode {
  return (localStorage.getItem(STORAGE_KEY_MODE) as EmbedMode) || 'app';
}

export function saveHost(host: string): void {
  localStorage.setItem(STORAGE_KEY_HOST, host);
}

export function saveWorksheetId(id: string): void {
  localStorage.setItem(STORAGE_KEY_WORKSHEET, id);
}

export function saveMode(mode: EmbedMode): void {
  localStorage.setItem(STORAGE_KEY_MODE, mode);
}
