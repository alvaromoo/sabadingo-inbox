import DOMPurify from 'dompurify';

/** Attributes that make the browser fetch something on its own. */
const FETCHING = ['src', 'srcset', 'background', 'poster'];

let blocked = 0;

const purify = DOMPurify(window);
purify.addHook('afterSanitizeAttributes', (node) => {
  let removed = false;
  for (const name of FETCHING) {
    const value = node.getAttribute(name);
    if (value === null || (name === 'src' && value.startsWith('data:image/'))) continue;
    node.removeAttribute(name);
    removed = true;
  }
  if (removed && node.nodeName === 'IMG') blocked += 1;
  if (/url\s*\(/i.test(node.getAttribute('style') ?? '')) node.removeAttribute('style');
});

export interface SafeHtml {
  html: string;
  blockedImages: number;
}

/** First line of defence; the sandboxed frame and its policy are the others. */
export function sanitizeHtml(dirty: string): SafeHtml {
  blocked = 0;
  const html = purify.sanitize(dirty, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['style', 'form', 'input', 'button', 'select', 'textarea', 'video', 'audio', 'source', 'track', 'link', 'meta', 'base'],
    FORBID_ATTR: ['target', 'ping', 'action', 'formaction'],
  });
  return { html, blockedImages: blocked };
}
