# The local cache is not encrypted in the beta

## Context

Search and fast startup need mail stored on disk. Encrypting it well means managing another key and a different database build.

## Decision

The beta stores the cache without encryption, and says so in `SECURITY.md`.

## Consequences

Simpler first version. Users rely on their operating system to protect their files. Worth revisiting after the beta.

## Status

Accepted
