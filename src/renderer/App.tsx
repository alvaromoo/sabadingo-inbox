import { useCallback, useEffect, useRef, useState } from 'react';
import type { Address, Draft, Folder, Message, MessageSummary } from '../core/mail-provider';
import type { Connection } from './client';
import { Compose } from './Compose';
import { folderName, language, t } from './i18n';
import { MessageBody } from './MessageBody';

const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' });
const nameOf = (address: Address) => address.name ?? address.email;

export function App({ client, isDemo }: Connection) {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [folderId, setFolderId] = useState('inbox');
  const [messages, setMessages] = useState<MessageSummary[]>([]);
  const [open, setOpen] = useState<Message | null>(null);
  const [composing, setComposing] = useState(false);
  const [canSend, setCanSend] = useState(false);
  const [notice, setNotice] = useState('');
  const currentFolder = useRef(folderId);
  const wantedMessage = useRef('');

  const refresh = useCallback(async () => {
    const wanted = currentFolder.current;
    const [nextFolders, nextMessages] = await Promise.all([client.listFolders(), client.listMessages(wanted)]);
    // The user may have changed folder while this was loading.
    if (wanted !== currentFolder.current) return;
    setFolders(nextFolders);
    setMessages(nextMessages);
  }, [client]);

  const report = useCallback(() => setNotice(t.loadFailed), []);

  useEffect(() => {
    client.getCapabilities().then((c) => setCanSend(c.send), report);
  }, [client, report]);

  useEffect(() => {
    currentFolder.current = folderId;
    refresh().catch(report);
  }, [folderId, refresh, report]);

  useEffect(
    () =>
      client.subscribe(({ message }) => {
        setNotice(`${t.newMail} ${nameOf(message.from)}`);
        refresh().catch(report);
      }),
    [client, refresh, report],
  );

  function selectFolder(id: string) {
    wantedMessage.current = '';
    setFolderId(id);
    setMessages([]);
    setOpen(null);
    setComposing(false);
  }

  async function selectMessage(summary: MessageSummary) {
    wantedMessage.current = summary.id;
    setComposing(false);
    const message = await client.getMessage(summary.folderId, summary.id);
    // A slower, earlier click must not replace a later one.
    if (wantedMessage.current !== summary.id) return;
    setOpen(message);
    if (summary.unread) {
      await client.markRead(summary.folderId, summary.id);
      await refresh();
    }
  }

  async function send(draft: Draft) {
    await client.send(draft);
    setComposing(false);
    setNotice(t.sent);
    await refresh();
  }

  return (
    <div className="app">
      <header>
        <strong>Sabadingo Inbox</strong>
        {isDemo && <span className="demo">{t.demo}</span>}
        <span className="status" role="status">{notice}</span>
      </header>
      <nav aria-label={t.folders}>
        {canSend && <button className="primary" onClick={() => setComposing(true)}>{t.compose}</button>}
        <ul>
          {folders.map((folder) => (
            <li key={folder.id}>
              <button aria-current={folder.id === folderId || undefined} onClick={() => selectFolder(folder.id)}>
                <span>{folderName(folder.role, folder.name)}</span>
                {folder.unread > 0 && <span className="count" aria-label={`${folder.unread} ${t.unread}`}>{folder.unread}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <section className="list" aria-label={t.messages}>
        {messages.length === 0 && <p className="empty">{t.noMessages}</p>}
        <ul>
          {messages.map((message) => (
            <li key={message.id}>
              <button
                className={message.unread ? 'unread' : undefined}
                aria-current={message.id === open?.id || undefined}
                onClick={() => selectMessage(message).catch(report)}
              >
                <span className="from">{nameOf(folderId === 'sent' ? (message.to[0] ?? message.from) : message.from)}</span>
                <span className="subject">{message.subject || t.noSubject}</span>
                <span className="snippet">{message.snippet}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <main>
        {composing ? (
          <Compose onSend={send} onCancel={() => setComposing(false)} />
        ) : open ? (
          <article key={`${open.folderId}/${open.id}`}>
            <h1>{open.subject || t.noSubject}</h1>
            <p className="meta">
              {nameOf(open.from)} &lt;{open.from.email}&gt;<br />
              {t.to}: {open.to.map((a) => a.email).join(', ')} · {dateFormat.format(new Date(open.date))}
            </p>
            {open.attachments.length > 0 && (
              <ul className="attachments" aria-label={t.attachments}>
                {open.attachments.map((file) => (
                  <li key={file.name}>{file.name} ({Math.ceil(file.size / 1024)} KB)</li>
                ))}
              </ul>
            )}
            <MessageBody message={open} onOpenLink={(url) => void client.openLink(url).catch(report)} />
          </article>
        ) : (
          <p className="empty">{t.selectMessage}</p>
        )}
      </main>
    </div>
  );
}
