# Product

## The problem

Reading mail safely and quickly on a computer usually means trusting a web client or a large application that loads remote content, hides where links go and keeps your data in ways that are hard to check.

Sabadingo Inbox is a small desktop client that keeps everything on your computer, shows mail without letting it run or call home, and whose code anyone can read.

## Who it is for

People who want a desktop client for their own account, care about privacy and don't need a suite around it. The beta is for people with a Zoho Mail account who are comfortable creating an app password.

The account needs IMAP access, which [Zoho does not offer to new sign-ups on its free plan](https://www.zoho.com/mail/help/imap-access.html).

## Beta scope (0.1.0)

The full cycle with **one Zoho Mail account**:

- Inbox and folders.
- Read, reply and compose.
- New mail shown as soon as it arrives.
- Local search.
- Interface in English and Spanish.

A web demo runs the same interface on a made-up mailbox.

## Out of scope for the beta

- More than one account.
- Providers other than Zoho Mail.
- OAuth sign-in (next version).
- Encrypting the local cache.
- A server of our own, sync between devices or telemetry.
- Mobile apps.
- Calendar, contacts, rules and filters.

## Phases

1. **Foundation.** The structure, the provider interface, a fake provider with demo data and a minimal interface, in the app and on the web.
2. **Receiving.** The IMAP connector with IDLE, the app password in the system keychain and the local store.
3. **Sending and search.** SMTP, reply, and full-text search.
4. **Beta 0.1.0.** Packaged builds, the public demo and a manual check against Zoho.

## Roadmap after the beta

- OAuth with PKCE.
- Other IMAP providers.
- Several accounts.
