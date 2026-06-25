export function extractUnknownComponents(source: string, registry: Record<string, any>) {
  const used = new Set<string>();
  const allowed = new Set(Object.keys(registry));

  const matches = source.match(/<\/?([A-Z][A-Za-z0-9]*)\b/g) ?? [];

  for (const m of matches) {
    const name = m.replace(/<\/?/, '');
    used.add(name);
  }

  return [...used].filter((name) => !allowed.has(name));
}

export function stripUnknownComponents(source: string, unknown: string[]) {
  let out = source;

  for (const name of unknown) {
    const regex = new RegExp(`<\\/?${name}\\b[^>]*>`, 'g');
    out = out.replace(regex, '');
  }

  return out;
}
