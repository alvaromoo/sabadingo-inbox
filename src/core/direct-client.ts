import type { MailClient } from './bridge';
import type { MailProvider } from './mail-provider';

/** A MailClient over a provider in the same process, as in the web demo. */
export function createDirectClient(provider: MailProvider, openLink: (url: string) => void): MailClient {
  return {
    getCapabilities: async () => provider.capabilities,
    listFolders: () => provider.listFolders(),
    listMessages: (folderId) => provider.listMessages(folderId),
    getMessage: (folderId, messageId) => provider.getMessage(folderId, messageId),
    markRead: (folderId, messageId) => provider.markRead(folderId, messageId),
    send: (draft) => provider.send(draft),
    subscribe: (listener) => provider.subscribe(listener),
    openLink: async (url) => openLink(url),
  };
}
