import { ipcMain, shell, type IpcMainInvokeEvent } from 'electron';
import { channels } from '../core/bridge';
import { isOpenable } from '../core/links';
import type { Draft, MailProvider } from '../core/mail-provider';

/**
 * Arguments come from the renderer and are checked here: a compromised
 * interface must not get more than these operations.
 */
export function registerIpc(provider: MailProvider, isTrusted: (url: string) => boolean): void {
  const handle = (channel: string, handler: (...args: unknown[]) => unknown) => {
    ipcMain.handle(channel, (event: IpcMainInvokeEvent, ...args: unknown[]) => {
      if (!event.senderFrame || !isTrusted(event.senderFrame.url)) throw new Error('Untrusted sender');
      return handler(...args);
    });
  };

  handle(channels.getCapabilities, () => provider.capabilities);
  handle(channels.listFolders, () => provider.listFolders());
  handle(channels.listMessages, (folderId) => provider.listMessages(text(folderId)));
  handle(channels.getMessage, (folderId, messageId) => provider.getMessage(text(folderId), text(messageId)));
  handle(channels.markRead, (folderId, messageId) => provider.markRead(text(folderId), text(messageId)));
  handle(channels.send, (draft) => provider.send(toDraft(draft)));
  handle(channels.openLink, (url) => {
    const target = text(url);
    if (!isOpenable(target)) throw new Error('Refused to open this link');
    return shell.openExternal(target);
  });
}

function text(value: unknown): string {
  if (typeof value !== 'string') throw new Error('Expected a string');
  return value;
}

function toDraft(value: unknown): Draft {
  const draft = value as Partial<Draft> | null;
  if (!draft || !Array.isArray(draft.to)) throw new Error('Expected a draft');
  return {
    to: draft.to.map((address) => ({ email: text(address?.email) })),
    subject: text(draft.subject),
    text: text(draft.text),
  };
}
