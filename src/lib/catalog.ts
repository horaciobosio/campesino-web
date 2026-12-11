import snapshot from '../data/catalogo.snapshot.json';
import { appCopy, copyById, type AppCopy } from '../data/apps';

export const CATALOG_URL = 'https://horaciobosio.github.io/campesino-releases/catalogo.json';
export const FEED_URL = 'https://horaciobosio.github.io/campesino-releases/feed.xml';
const RELEASES_API = 'https://api.github.com/repos/horaciobosio/campesino-releases/releases?per_page=100';

export type Platform = 'phone' | 'tv' | 'auto';

export interface Release {
  version: string;
  versionCode: number;
  date: string;
  apk: string;
  sha256: string;
  size: number;
  notes: string;
}

export interface CatalogApp {
  id: string;
  name: string;
  tagline: string;
  category: string;
  platforms: Platform[];
  minAndroid: string | null;
  package: string | null;
  license: string;
  source: string | null;
  playStore: string | null;
  status: string;
  listed: boolean;
  latest: Release | null;
  versions: Release[];
}

export interface App extends CatalogApp {
  copy: AppCopy;
  downloads: number;
}

interface Catalog {
  updated: string | null;
  apps: CatalogApp[];
}

async function fetchJson<T>(url: string, headers: Record<string, string> = {}): Promise<T | null> {
  try {
    const response = await fetch(url, { headers });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

// The build runs hourly and after every release: the live catalog wins, and the
// committed snapshot keeps a build working when GitHub is unreachable.
async function loadCatalog(): Promise<Catalog> {
  return (await fetchJson<Catalog>(CATALOG_URL)) ?? (snapshot as Catalog);
}

async function loadDownloadCounts(): Promise<Map<string, number>> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const releases = await fetchJson<{ tag_name: string; assets: { download_count: number }[] }[]>(RELEASES_API, headers);
  const counts = new Map<string, number>();
  for (const release of releases ?? []) {
    const appId = release.tag_name.replace(/-v\d+\.\d+\.\d+$/, '');
    const total = release.assets.reduce((sum, asset) => sum + asset.download_count, 0);
    counts.set(appId, (counts.get(appId) ?? 0) + total);
  }
  return counts;
}

let cached: Promise<{ apps: App[]; updated: string | null }> | null = null;

export function getCatalog() {
  cached ??= (async () => {
    const [catalog, counts] = await Promise.all([loadCatalog(), loadDownloadCounts()]);
    const byId = new Map(catalog.apps.map((app) => [app.id, app]));
    const apps = appCopy
      .filter((copy) => byId.has(copy.id))
      .map((copy) => ({ ...byId.get(copy.id)!, copy, downloads: counts.get(copy.id) ?? 0 }));
    return { apps, updated: catalog.updated };
  })();
  return cached;
}

export async function getApp(id: string): Promise<App> {
  const { apps } = await getCatalog();
  const app = apps.find((candidate) => candidate.id === id);
  if (!app) throw new Error(`No app '${id}' in the catalog`);
  return app;
}

export function hasCopy(id: string) {
  return copyById.has(id);
}

export const platformNames: Record<Platform, string> = {
  phone: 'Teléfono y tablet',
  tv: 'Android TV',
  auto: 'Android Auto',
};

export function formatSize(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
}

// Release notes are the small Markdown subset release_notes.py writes: ### headings
// and "- " items. Rendering it here avoids a Markdown dependency for two constructs.
export function notesToHtml(notes: string) {
  const escape = (text: string) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const html: string[] = [];
  let inList = false;
  for (const line of notes.split('\n')) {
    const item = line.match(/^- (.*)$/);
    if (item) {
      if (!inList) html.push('<ul>');
      inList = true;
      html.push(`<li>${escape(item[1])}</li>`);
      continue;
    }
    if (inList) html.push('</ul>');
    inList = false;
    const heading = line.match(/^#{1,6} (.*)$/);
    if (heading) html.push(`<h4>${escape(heading[1])}</h4>`);
    else if (line.trim()) html.push(`<p>${escape(line)}</p>`);
  }
  if (inList) html.push('</ul>');
  return html.join('');
}
