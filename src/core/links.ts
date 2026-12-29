export interface LinkInfo {
  /** The real destination, normalized: international names show as punycode. */
  destination: string;
  /** The visible text is an address that leads somewhere else. */
  misleading: boolean;
}

const OPENABLE = new Set(['http:', 'https:', 'mailto:']);

export function isOpenable(url: string): boolean {
  const parsed = URL.parse(url);
  return parsed !== null && OPENABLE.has(parsed.protocol);
}

/** Returns null for anything that must not be opened, relative links included. */
export function inspectLink(href: string, text: string): LinkInfo | null {
  const url = URL.parse(href.trim());
  if (!url || !OPENABLE.has(url.protocol)) return null;
  const actual = url.protocol === 'mailto:' ? domainOf(url.pathname) : url.hostname;
  const misleading = claimedHosts(text).some((claimed) => !isSameSite(actual, claimed));
  return { destination: url.href, misleading };
}

function domainOf(email: string): string {
  return email.slice(email.lastIndexOf('@') + 1).toLowerCase();
}

/** A bare "name.ext" is more likely a file than an address. */
const FILE_EXTENSION = /\.(pdf|docx?|xlsx?|pptx?|txt|csv|png|jpe?g|gif|svg|zip|html?|md|ics)$/i;

/** Hosts the text claims to lead to. */
function claimedHosts(text: string): string[] {
  const words = text.trim().split(/\s+/);
  const hosts: string[] = [];
  for (const raw of words) {
    const word = raw.replace(/^[(<"']+|[)>"'.,;:!?]+$/g, '');
    const explicit = /^(https?:\/\/|www\.)/i.test(word);
    // Without a scheme, only a text that is nothing but an address counts.
    const bare = words.length === 1 && /^[^/@\s]+\.\p{L}{2,}(\/\S*)?$/u.test(word) && !FILE_EXTENSION.test(word);
    if (!explicit && !bare) continue;
    const url = URL.parse(/^https?:\/\//i.test(word) ? word : `https://${word}`);
    if (url) hosts.push(url.hostname);
  }
  return hosts;
}

/** The claimed host itself, or one of its subdomains. */
function isSameSite(actual: string, claimed: string): boolean {
  const strip = (host: string) => host.toLowerCase().replace(/^www\./, '');
  const a = strip(actual);
  const c = strip(claimed);
  return a === c || a.endsWith(`.${c}`);
}
