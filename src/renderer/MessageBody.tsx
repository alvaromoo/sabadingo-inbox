import { useMemo, useRef, useState } from 'react';
import { inspectLink, type LinkInfo } from '../core/links';
import type { Message } from '../core/mail-provider';
import { t } from './i18n';
import { sanitizeHtml } from './sanitize';

const FRAME_POLICY = "default-src 'none'; style-src 'unsafe-inline'; img-src data:";

/** The only place where mail content is rendered. */
export function MessageBody({ message, onOpenLink }: { message: Message; onOpenLink: (url: string) => void }) {
  if (message.html === undefined) return <pre className="body-text">{message.text}</pre>;
  return <HtmlBody html={message.html} onOpenLink={onOpenLink} />;
}

function HtmlBody({ html, onOpenLink }: { html: string; onOpenLink: (url: string) => void }) {
  const safe = useMemo(() => sanitizeHtml(html), [html]);
  const frame = useRef<HTMLIFrameElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [hovered, setHovered] = useState('');
  const [pending, setPending] = useState<LinkInfo | null>(null);

  const source = `<!doctype html><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${FRAME_POLICY}">
<style>body{font:15px/1.5 system-ui,sans-serif;margin:0;color:#1d1d1f;overflow-wrap:break-word}img{max-width:100%;height:auto}</style>
${safe.html}`;

  // The frame runs no scripts; these listeners run here, in the interface.
  function watchLinks() {
    const content = frame.current?.contentDocument;
    if (!content) return;
    const linkAt = (event: Event) => (event.target as Element).closest?.('a[href], area[href]') ?? null;
    const inspect = (link: Element) => inspectLink(link.getAttribute('href') ?? '', link.textContent ?? '');
    const activate = (event: Event) => {
      const link = linkAt(event);
      if (!link) return;
      event.preventDefault();
      const info = inspect(link);
      if (!info) return;
      setPending(info);
      dialog.current?.showModal();
    };
    const preview = (event: Event) => {
      const link = linkAt(event);
      setHovered(link ? (inspect(link)?.destination ?? '') : '');
    };
    content.addEventListener('click', activate);
    content.addEventListener('auxclick', activate);
    content.addEventListener('mouseover', preview);
    content.addEventListener('focusin', preview);
  }

  return (
    <>
      {safe.blockedImages > 0 && <p className="notice">{t.blockedImages} {safe.blockedImages}</p>}
      <iframe
        ref={frame}
        className="body-frame"
        title={t.body}
        sandbox="allow-same-origin"
        referrerPolicy="no-referrer"
        srcDoc={source}
        onLoad={watchLinks}
      />
      <div className="link-status" aria-live="polite">{hovered}</div>
      <dialog ref={dialog} className="link-dialog" onClose={() => setPending(null)}>
        {pending && (
          <form method="dialog">
            <h2>{t.openQuestion}</h2>
            {pending.misleading && <p className="warning" role="alert">{t.misleading}</p>}
            <p>{t.destination}:</p>
            <p className="destination">{pending.destination}</p>
            <div className="actions">
              <button autoFocus>{t.cancel}</button>
              <button onClick={() => onOpenLink(pending.destination)}>{t.open}</button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
