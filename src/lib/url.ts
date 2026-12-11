const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** A site path with the deploy base in front, such as url('/apps/pdf/'). */
export function url(path = '/') {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function absoluteUrl(path: string, site: URL | undefined) {
  return new URL(url(path), site ?? 'https://horaciobosio.github.io').href;
}
