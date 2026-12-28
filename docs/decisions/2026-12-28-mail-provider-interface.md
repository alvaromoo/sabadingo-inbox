# One MailProvider interface with declared capabilities

## Context

The demo and the tests need mail without a server, and more account types may come.

## Decision

A common `MailProvider` interface whose implementations declare what they can do. One generic IMAP connector, with Zoho as a preset of servers, and a fake connector for the demo and the tests.

## Consequences

Interface and tests don't depend on a server. The fake connector has to behave like a real one, or it will hide bugs.

## Status

Accepted
