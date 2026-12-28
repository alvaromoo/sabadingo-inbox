# Local only, and mail content is hostile

## Context

The app holds an account password and shows content that strangers send.

## Decision

No server and no telemetry. The password lives in the system keychain, never in files or logs. Message HTML is sanitized and isolated, without scripts; Electron runs with `contextIsolation`, `sandbox`, no `nodeIntegration` and a strict policy. Remote images are blocked by default, links show their real destination, TLS is always verified and attachments never open on their own.

## Consequences

No crash reports or usage data: problems are learned from issues. Some messages look plainer than in other clients. Details in the [threat model](../threat-model.md).

## Status

Accepted
