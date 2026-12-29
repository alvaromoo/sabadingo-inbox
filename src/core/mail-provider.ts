/** What every account type offers. See docs/decisions for why it looks like this. */
export interface MailProvider {
  readonly capabilities: ProviderCapabilities;
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  listFolders(): Promise<Folder[]>;
  /** Newest first. */
  listMessages(folderId: string): Promise<MessageSummary[]>;
  getMessage(folderId: string, messageId: string): Promise<Message>;
  markRead(folderId: string, messageId: string): Promise<void>;
  send(draft: Draft): Promise<void>;
  /** Returns the function that unsubscribes. */
  subscribe(listener: MailListener): () => void;
}

export interface ProviderCapabilities {
  /** New mail arrives without asking for it (IMAP IDLE). */
  push: boolean;
  send: boolean;
  serverSearch: boolean;
}

export type FolderRole = 'inbox' | 'sent' | 'drafts' | 'archive' | 'junk' | 'trash' | 'other';

export interface Folder {
  id: string;
  name: string;
  role: FolderRole;
  unread: number;
}

export interface Address {
  name?: string;
  email: string;
}

export interface MessageSummary {
  id: string;
  folderId: string;
  from: Address;
  to: Address[];
  subject: string;
  /** ISO 8601. */
  date: string;
  snippet: string;
  unread: boolean;
}

export interface Attachment {
  name: string;
  mimeType: string;
  size: number;
}

export interface Message extends MessageSummary {
  text: string;
  /** As received: untrusted. Only MessageBody may render it. */
  html?: string;
  attachments: Attachment[];
}

export interface Draft {
  to: Address[];
  subject: string;
  text: string;
}

export type MailEvent = { type: 'message-added'; message: MessageSummary };

export type MailListener = (event: MailEvent) => void;
