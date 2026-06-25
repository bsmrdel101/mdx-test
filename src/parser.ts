import { parseDocument } from 'htmlparser2';
import { cloneElement, isValidElement } from 'react';
import { components } from './registry';


export function parse(source: string) {
  const doc = parseDocument(source, { xmlMode: true });
  validateNodes(doc.children, components);
  return doc.children;
}

export function renderNode(node: any, registry: Record<string, any>) {
  if (node.type === 'text') {
    const text = node.data.trim();
    return text.length ? text : null;
  } else if (node.type === 'tag') {
    const entry = registry[node.name];
    if (!entry) return null;

    const handler = typeof entry === 'function' ? entry : entry.component;
    if (!handler) return null;

    const props = coerceProps(node.attribs || {});
    const children = (node.children || [])
      .map((c: any, i: number) => {
        const child = renderNode(c, registry);

        if (isValidElement(child)) {
          return cloneElement(child, { key: i });
        }

        return child;
      })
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

function validateNodes(nodes: any[], registry: Record<string, any>) {
  for (const node of nodes) {
    if (node.type === 'tag') {
      if (!registry[node.name]) {
        throw new Error(`Unknown component "${node.name}"`);
      }
      validateNodes(node.children || [], registry);
    }
  }
}
