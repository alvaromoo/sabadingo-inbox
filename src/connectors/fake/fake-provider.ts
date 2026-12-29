import type {
  Draft, Folder, MailEvent, MailListener, MailProvider, Message, MessageSummary, ProviderCapabilities,
} from '../../core/mail-provider';
import * as demo from './demo-mailbox';

export interface FakeProviderOptions {
  /** When the live message arrives after connecting; null for never. */
  liveDelayMs?: number | null;
  now?: () => Date;
}

/** A mailbox in memory, for the demo and the tests. */
export class FakeMailProvider implements MailProvider {
  readonly capabilities: ProviderCapabilities = { push: true, send: true, serverSearch: false };

  readonly #liveDelayMs: number | null;
  readonly #now: () => Date;
  readonly #messages: Message[];
  readonly #listeners = new Set<MailListener>();
  #connected = false;
  #liveTimer: ReturnType<typeof setTimeout> | undefined;
  #liveDelivered = false;
  #sentCount = 0;

  constructor({ liveDelayMs = 6000, now = () => new Date() }: FakeProviderOptions = {}) {
    this.#liveDelayMs = liveDelayMs;
    this.#now = now;
    this.#messages = demo.messages.map((seed) => this.#fromSeed(seed, seed.age));
  }

  async connect(): Promise<void> {
    if (this.#connected) return;
    this.#connected = true;
    if (this.#liveDelayMs !== null && !this.#liveDelivered) {
      this.#liveTimer = setTimeout(() => this.#deliverLive(), this.#liveDelayMs);
    }
  }

  async disconnect(): Promise<void> {
    this.#connected = false;
    clearTimeout(this.#liveTimer);
  }

  async listFolders(): Promise<Folder[]> {
    this.#assertConnected();
    return demo.folders.map((folder) => ({
      ...folder,
      unread: this.#messages.filter((m) => m.folderId === folder.id && m.unread).length,
    }));
  }

  async listMessages(folderId: string): Promise<MessageSummary[]> {
    this.#assertFolder(folderId);
    return this.#messages
      .filter((message) => message.folderId === folderId)
      .sort((a, b) => b.date.localeCompare(a.date))
      .map(summaryOf);
  }

  async getMessage(folderId: string, messageId: string): Promise<Message> {
    return structuredClone(this.#find(folderId, messageId));
  }

  async markRead(folderId: string, messageId: string): Promise<void> {
    this.#find(folderId, messageId).unread = false;
  }

  async send(draft: Draft): Promise<void> {
    this.#assertConnected();
    if (draft.to.length === 0) throw new Error('A message needs at least one recipient');
    this.#sentCount += 1;
    this.#messages.push({
      id: `sent-${this.#sentCount}`,
      folderId: 'sent',
      from: demo.owner,
      to: structuredClone(draft.to),
      subject: draft.subject,
      date: this.#now().toISOString(),
      snippet: snippetOf(draft.text),
      unread: false,
      text: draft.text,
      attachments: [],
    });
  }

  subscribe(listener: MailListener): () => void {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  #deliverLive(): void {
    this.#liveDelivered = true;
    const message = this.#fromSeed(demo.liveMessage, 0);
    this.#messages.push(message);
    const event: MailEvent = { type: 'message-added', message: summaryOf(message) };
    for (const listener of this.#listeners) listener(event);
  }

  #fromSeed(seed: Omit<demo.SeedMessage, 'age'>, age: number): Message {
    const { unread = false, attachments = [], ...rest } = seed;
    return {
      ...rest,
      to: [demo.owner],
      date: new Date(this.#now().getTime() - age * 60_000).toISOString(),
      snippet: snippetOf(seed.text),
      unread,
      attachments: structuredClone(attachments),
    };
  }

  #assertConnected(): void {
    if (!this.#connected) throw new Error('Not connected');
  }

  #assertFolder(folderId: string): void {
    this.#assertConnected();
    if (!demo.folders.some((folder) => folder.id === folderId)) throw new Error(`Unknown folder: ${folderId}`);
  }

  #find(folderId: string, messageId: string): Message {
    this.#assertFolder(folderId);
    const message = this.#messages.find((m) => m.folderId === folderId && m.id === messageId);
    if (!message) throw new Error(`Unknown message: ${messageId}`);
    return message;
  }
}

function snippetOf(text: string): string {
  return text.replace(/\s+/g, ' ').trim().slice(0, 120);
}

function summaryOf({ text: _text, html: _html, attachments: _attachments, ...summary }: Message): MessageSummary {
  return structuredClone(summary);
}
