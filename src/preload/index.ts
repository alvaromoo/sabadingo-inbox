import { contextBridge, ipcRenderer } from 'electron';
import { channels, type MailClient } from '../core/bridge';
import type { MailEvent } from '../core/mail-provider';

// One function per operation: the interface never sees ipcRenderer.
const client: MailClient = {
  getCapabilities: () => ipcRenderer.invoke(channels.getCapabilities),
  listFolders: () => ipcRenderer.invoke(channels.listFolders),
  listMessages: (folderId) => ipcRenderer.invoke(channels.listMessages, folderId),
  getMessage: (folderId, messageId) => ipcRenderer.invoke(channels.getMessage, folderId, messageId),
  markRead: (folderId, messageId) => ipcRenderer.invoke(channels.markRead, folderId, messageId),
  send: (draft) => ipcRenderer.invoke(channels.send, draft),
  openLink: (url) => ipcRenderer.invoke(channels.openLink, url),
  subscribe: (listener) => {
    const forward = (_event: unknown, payload: MailEvent) => listener(payload);
    ipcRenderer.on(channels.event, forward);
    return () => {
      ipcRenderer.removeListener(channels.event, forward);
    };
  },
};

contextBridge.exposeInMainWorld('mailClient', client);
