import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeMailProvider } from '../../src/connectors/fake/fake-provider';
import type { MailEvent, MailProvider } from '../../src/core/mail-provider';

async function connected(options?: ConstructorParameters<typeof FakeMailProvider>[0]): Promise<MailProvider> {
  const provider = new FakeMailProvider(options);
  await provider.connect();
  return provider;
}

const unreadIn = async (provider: MailProvider, id: string) =>
  (await provider.listFolders()).find((folder) => folder.id === id)?.unread;

describe('FakeMailProvider', () => {
  beforeEach(() => vi.useFakeTimers({ now: new Date('2030-01-15T12:00:00Z') }));
  afterEach(() => vi.useRealTimers());

  it('refuses to work before connecting', async () => {
    await expect(new FakeMailProvider().listFolders()).rejects.toThrow('Not connected');
  });

  it('declares what it can do', () => {
    expect(new FakeMailProvider().capabilities).toEqual({ push: true, send: true, serverSearch: false });
  });

  it('lists a folder newest first, without bodies', async () => {
    const list = await (await connected()).listMessages('inbox');
    expect(list.map((m) => m.date)).toEqual([...list.map((m) => m.date)].sort().reverse());
    expect(list[0]).not.toHaveProperty('text');
    expect(list[0]).not.toHaveProperty('html');
  });

  it('rejects unknown folders and messages', async () => {
    const provider = await connected();
    await expect(provider.listMessages('nope')).rejects.toThrow('Unknown folder');
    await expect(provider.getMessage('inbox', 'nope')).rejects.toThrow('Unknown message');
  });

  it('marks a message as read and updates the count', async () => {
    const provider = await connected();
    const before = await unreadIn(provider, 'inbox');
    await provider.markRead('inbox', 'nora-proofs');
    expect(await unreadIn(provider, 'inbox')).toBe(before! - 1);
  });

  it('hands out copies, as a server would', async () => {
    const provider = await connected();
    const message = await provider.getMessage('inbox', 'nora-proofs');
    message.subject = 'changed';
    expect((await provider.getMessage('inbox', 'nora-proofs')).subject).not.toBe('changed');
  });

  it('puts a sent message in Sent', async () => {
    const provider = await connected();
    await provider.send({ to: [{ email: 'nora@harborpine.example' }], subject: 'Hi', text: 'Hello' });
    const [newest] = await provider.listMessages('sent');
    expect(newest).toMatchObject({ subject: 'Hi', snippet: 'Hello', unread: false });
  });

  it('needs a recipient to send', async () => {
    await expect((await connected()).send({ to: [], subject: '', text: '' })).rejects.toThrow('recipient');
  });

  it('delivers one live message after connecting', async () => {
    const provider = await connected({ liveDelayMs: 1000 });
    const events: MailEvent[] = [];
    provider.subscribe((event) => events.push(event));
    await vi.advanceTimersByTimeAsync(999);
    expect(events).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(1);
    expect(events).toHaveLength(1);
    expect((await provider.listMessages('inbox'))[0]?.id).toBe(events[0]?.message.id);
    await provider.disconnect();
    await provider.connect();
    await vi.advanceTimersByTimeAsync(5000);
    expect(events).toHaveLength(1);
  });

  it('stops notifying after unsubscribing or disconnecting', async () => {
    const unsubscribed = vi.fn();
    const first = await connected({ liveDelayMs: 10 });
    first.subscribe(unsubscribed)();
    const disconnected = vi.fn();
    const second = await connected({ liveDelayMs: 10 });
    second.subscribe(disconnected);
    await second.disconnect();
    await vi.advanceTimersByTimeAsync(100);
    expect(unsubscribed).not.toHaveBeenCalled();
    expect(disconnected).not.toHaveBeenCalled();
  });
});
