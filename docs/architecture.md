# Architecture

Sabadingo Inbox is an Electron application written in TypeScript. Everything runs on the user's computer: there is no server of our own. The same React interface is also built as a static website, where a fake provider stands in for the mail server.

| Folder | What it has |
| --- | --- |
| `src/core/` | Plain TypeScript shared by all layers: the `MailProvider` interface, the bridge contract, link checks |
| `src/connectors/` | Implementations of `MailProvider` |
| `src/main/` | Electron main process: window, security settings, IPC handlers |
| `src/preload/` | The bridge exposed to the interface |
| `src/renderer/` | React interface |
| `tests/unit/` | Vitest |
| `tests/e2e/` | Playwright, against the built web demo |
| `tests/integration/` | Settings of the Dovecot server in `compose.yaml`, for the future IMAP and SMTP tests |

## Layers

```mermaid
flowchart TD
  UI[React interface] -->|MailClient| B{where it runs}
  B -->|app| P[preload bridge] -->|typed IPC| M[main process]
  B -->|web demo| F[fake provider]
  M --> MP[MailProvider]
  MP --> F2[fake provider]
  MP -.-> I[IMAP and SMTP connector, not built yet]
  M -.-> S[SQLite store, not built yet]
```

- **Interface.** Only knows `MailClient`, the part of `MailProvider` a screen needs. It gets an IPC client in the app and the fake provider in the demo, so both run the same screens.
- **Bridge.** `src/core/bridge.ts` declares every channel once, with its arguments and result. The preload exposes one function per operation, never `ipcRenderer`. The main process checks the sender and the arguments.
- **Main process.** Owns the connection, the credentials and, later, the store.
- **`MailProvider`.** One interface for every account type. A provider declares its capabilities (push, send, server search) so the interface doesn't offer what it can't do.
- **Connectors.** The fake one is here. The IMAP one will be generic, with Zoho as a preset of servers and ports, not as a subclass.

## Where the next pieces go

| Piece | Where it plugs in |
| --- | --- |
| IMAP with IDLE (ImapFlow) and SMTP (Nodemailer) | A new `MailProvider` in `src/connectors/imap/`, chosen in `src/main/index.ts` |
| Password in the system keychain | Behind an interface in the main process, passed to the connector when it is created |
| SQLite cache and full-text search | A store in the main process, between the IPC handlers and the provider |
| OAuth with PKCE | Another way to get credentials; `MailProvider` doesn't change |

## Data

Today nothing is stored and nothing leaves the device: the mailbox is made up and lives in memory. The beta will keep a local, unencrypted cache and talk only to the mail servers of the account. See the [threat model](threat-model.md).

## Decisions

Lasting decisions are in [decisions/](decisions/), one file each: `YYYY-MM-DD-short-title.md`.
