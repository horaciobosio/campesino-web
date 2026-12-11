// The site is rebuilt hourly, but a release published a minute ago should already be
// downloadable. On load, the page reads catalogo.json and, where an app has a newer
// version than the one baked into the HTML, swaps in the new version, size and link.

interface LiveRelease {
  version: string;
  versionCode: number;
  apk: string;
  size: number;
  date: string;
}

interface LiveCatalog {
  apps: { id: string; latest: LiveRelease | null }[];
}

const formatSize = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;

export async function refreshLiveVersions() {
  const targets = document.querySelectorAll<HTMLElement>('[data-live-app]');
  if (!targets.length) return;

  let catalog: LiveCatalog;
  try {
    const response = await fetch(document.body.dataset.catalog!, { cache: 'no-cache' });
    if (!response.ok) return;
    catalog = await response.json();
  } catch {
    return;
  }

  const latest = new Map(catalog.apps.map((app) => [app.id, app.latest]));
  for (const element of targets) {
    const release = latest.get(element.dataset.liveApp!);
    const builtCode = Number(element.dataset.liveCode ?? 0);
    if (!release || release.versionCode <= builtCode) continue;

    const field = element.dataset.liveField;
    if (field === 'version') element.textContent = release.version;
    else if (field === 'size') element.textContent = formatSize(release.size);
    else if (field === 'download' && element instanceof HTMLAnchorElement) {
      element.href = release.apk;
      element.hidden = false;
      element.removeAttribute('aria-disabled');
      element.removeAttribute('tabindex');
      const label = element.querySelector('[data-label]');
      if (label) label.textContent = `Descargar ${release.version}`;
    } else if (field === 'soon') element.hidden = true;
    else if (field === 'available') element.hidden = false;
  }
}
