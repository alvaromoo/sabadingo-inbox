import { app, BrowserWindow } from 'electron';
import { join } from 'node:path';
import { FakeMailProvider } from '../connectors/fake/fake-provider';
import { channels } from '../core/bridge';
import type { MailProvider } from '../core/mail-provider';
import { registerIpc } from './ipc';
import { APP_ORIGIN, denyPermissions, lockDown, registerAppScheme, serveInterface } from './security';

// Only the development server, and never in a packaged app.
const devUrl = app.isPackaged ? undefined : process.env['ELECTRON_RENDERER_URL'];
const trustedOrigin = devUrl ? new URL(devUrl).origin : APP_ORIGIN;

app.enableSandbox();
registerAppScheme();

function createWindow(): void {
  const window = new BrowserWindow({
    width: 1100,
    height: 720,
    minWidth: 760,
    minHeight: 480,
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      // Its dictionaries are downloaded from Google: nothing may call out.
      spellcheck: false,
    },
  });
  lockDown(window.webContents);
  void window.loadURL(devUrl ?? `${APP_ORIGIN}/index.html`);
}

async function start(): Promise<void> {
  await app.whenReady();
  denyPermissions();
  serveInterface(join(__dirname, '../renderer'));

  // The IMAP connector will be chosen here once it exists.
  const provider: MailProvider = new FakeMailProvider();
  await provider.connect();
  registerIpc(provider, (url) => url.startsWith(`${trustedOrigin}/`));
  provider.subscribe((event) => {
    for (const window of BrowserWindow.getAllWindows()) window.webContents.send(channels.event, event);
  });

  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

void start();
