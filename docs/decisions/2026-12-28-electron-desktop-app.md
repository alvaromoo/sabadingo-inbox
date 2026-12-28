# Desktop app with Electron and TypeScript, demo on the web

## Context

The client has to speak IMAP and SMTP, which a web page can't, and should be easy to try without installing anything.

## Decision

An Electron app written in TypeScript. The same interface, with a fake provider, is published as a demo on GitHub Pages. Tauri was not chosen because the mail libraries are JavaScript.

## Consequences

One language and one interface for app and demo. Larger downloads, and Electron's security settings and updates need attention.

## Status

Accepted
