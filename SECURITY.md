# Security

Please don't report a security problem in a public issue. Use [a private report](https://github.com/alvaromoo/sabadingo-inbox/security/advisories/new) instead: only the maintainer can see it.

Say what can happen and how to reproduce it. You'll get an answer within a week and, once it is fixed, credit if you want it.

Only the latest version gets fixes.

## What to know before using it

Sabadingo Inbox is in early development and does not connect to real accounts yet.

The beta will keep a local cache of your mail **without encrypting it**: anyone who can read your user files can read that mail. Full-disk encryption helps. The password will be kept in the operating system keychain, never in files or logs.

What the app defends against, and what it doesn't, is in the [threat model](docs/threat-model.md).
