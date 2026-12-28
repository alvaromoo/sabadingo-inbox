# IMAP with IDLE and SMTP, app password first

## Context

The beta targets one Zoho Mail account. It has to learn about new mail at once and be able to send.

## Decision

IMAP with IDLE to receive, SMTP to send. The beta signs in with a Zoho app password, kept in the system keychain. OAuth with PKCE comes in the following version, because it needs an app registration and more moving parts.

## Consequences

Standard protocols that other providers share. The user has to create an app password by hand until OAuth arrives.

## Status

Accepted
