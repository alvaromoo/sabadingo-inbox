# Sabadingo Inbox

A free and open source desktop email client that keeps everything on your computer and doesn't let a message run code or call home.

[![CI](https://github.com/alvaromoo/sabadingo-inbox/actions/workflows/ci.yml/badge.svg)](https://github.com/alvaromoo/sabadingo-inbox/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/alvaromoo/sabadingo-inbox)](LICENSE)

**Early development: it can't connect to a real account yet.** What you can run today is the interface on a made-up mailbox.

[Report a bug](https://github.com/alvaromoo/sabadingo-inbox/issues/new?template=bug.yml) · [Suggest an idea](https://github.com/alvaromoo/sabadingo-inbox/issues/new?template=idea.yml)

![A message pretending to be from a bank. Its link shows one address and leads to another, and the app says so before opening it](docs/images/inbox.png)

## What it does

Today, on the made-up mailbox:

- **Shows mail without letting it act.** Scripts never run and remote images, tracking pixels included, are blocked.
- **Tells you where a link really goes,** and warns when the text shows a different address.
- **Folders, reading and writing,** with new mail appearing as it arrives.
- **English and Spanish.**

The first beta, 0.1.0, will do this with one Zoho Mail account, plus replying and local search. See [the product notes](docs/product.md).

## Private by design

No server of our own, no accounts with us and no telemetry. Today nothing leaves your computer. The beta will talk only to your mail provider, keep the password in the system keychain and store a local cache of your mail **without encrypting it**. More in [SECURITY.md](SECURITY.md) and the [threat model](docs/threat-model.md).

## Run it on your computer

You need Node 22.12 or later.

```bash
git clone https://github.com/alvaromoo/sabadingo-inbox.git
cd sabadingo-inbox
npm ci
npm run dev
```

`npm run dev:web` runs the same interface in your browser.

## Under the hood

Electron, React and TypeScript. The interface only knows a small `MailClient`: in the app it crosses a typed bridge to the main process, and in the web demo it talks to a fake provider, so both run the same screens.

The interesting problem is showing HTML that a stranger wrote. It is sanitized, then rendered in a sandboxed frame that can't run scripts, under a policy that forbids loading anything, while the app watches the links from outside. More in [docs/architecture.md](docs/architecture.md).

## Taking part

Bug reports, ideas, questions, translations and code are welcome: [open an issue](https://github.com/alvaromoo/sabadingo-inbox/issues/new/choose) or read [CONTRIBUTING.md](CONTRIBUTING.md). The maintainer reviews every change and is the only one who merges.

## Roadmap

- Receive mail from Zoho over IMAP, with the password in the system keychain.
- Send, reply and search on your computer.
- Packaged builds and an online demo.
- After the beta: OAuth sign-in, other providers and several accounts.

## License

Copyright © 2026 Álvaro Moreno García

Sabadingo Inbox is free software under the [GNU Affero General Public License](LICENSE), version 3 or later. It comes with no warranty.

In short: use it, study it, change it and share it. If you share a modified version, or let people use it over a network, you must offer them its source code under the same license.

The name and the symbol are not covered by the license: please give modified versions a name and a symbol of their own.
