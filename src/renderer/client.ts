import { FakeMailProvider } from '../connectors/fake/fake-provider';
import type { MailClient } from '../core/bridge';
import { createDirectClient } from '../core/direct-client';

declare global {
  interface Window {
    /** Set by the preload script; absent in the web demo. */
    mailClient?: MailClient;
  }
}

export interface Connection {
  client: MailClient;
  isDemo: boolean;
}

export async function connect(): Promise<Connection> {
  if (window.mailClient) return { client: window.mailClient, isDemo: false };
  const provider = new FakeMailProvider();
  await provider.connect();
  const openLink = (url: string) => void window.open(url, '_blank', 'noopener,noreferrer');
  return { client: createDirectClient(provider, openLink), isDemo: true };
}
