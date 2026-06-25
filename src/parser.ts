import { parseDocument } from 'htmlparser2';


export function parse(source: string) {
  const doc = parseDocument(source, { xmlMode: true });
  return doc.children;
}

export function renderNode(node: any, registry: Record<string, any>) {
  if (node.type === 'text') {
    return node.data;
  } else if (node.type === 'tag') {
    const entry = registry[node.name];
    if (!entry) return null;

    const handler = typeof entry === 'function' ? entry : entry.component;
    if (!handler) return null;

    const props = coerceProps(node.attribs || {});
    const children = (node.children || [])
      .map((c: any) => renderNode(c, registry))
      .flat()
      .filter((v: any) => v !== null && v !== undefined);
    
    return handler({ ...props, children });
  }

  return null;
}

function coerceProps(props: Record<string, any>) {
  const out: any = {};

  for (const [k, v] of Object.entries(props)) {
    if (v === 'true') out[k] = true;
    else if (v === 'false') out[k] = false;
    else if (/^-?\d+(\.\d+)?$/.test(v)) out[k] = Number(v);
    else out[k] = v;
  }

  return out;
}
