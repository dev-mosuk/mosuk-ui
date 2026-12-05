export function sourceDomain(href?: string): string {
  if (!href) {
    return '';
  }

  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function sourceMark(title?: string, domain?: string): string {
  const source = title?.trim() || domain || '?';

  return source.slice(0, 1).toUpperCase();
}
