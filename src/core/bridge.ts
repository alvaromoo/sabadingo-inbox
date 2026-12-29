import type { Draft, Folder, MailListener, Message, MessageSummary, ProviderCapabilities } from './mail-provider';

/**
 * Everything the interface can ask for. In the app it travels over IPC; in the
 * web demo it calls a provider directly. The interface can't tell them apart.
 */
export interface MailClient {
  getCapabilities(): Promise<ProviderCapabilities>;
  listFolders(): Promise<Folder[]>;
  listMessages(folderId: string): Promise<MessageSummary[]>;
  getMessage(folderId: string, messageId: string): Promise<Message>;
  markRead(folderId: string, messageId: string): Promise<void>;
  send(draft: Draft): Promise<void>;
  subscribe(listener: MailListener): () => void;
  /** Opens a link the user has confirmed, outside the app. */
  openLink(url: string): Promise<void>;
}

/** One IPC channel per operation, declared once for both ends. */
export const channels = {
  getCapabilities: 'mail:get-capabilities',
  listFolders: 'mail:list-folders',
  listMessages: 'mail:list-messages',
  getMessage: 'mail:get-message',
  markRead: 'mail:mark-read',
  send: 'mail:send',
  openLink: 'app:open-link',
  event: 'mail:event',
} as const;
