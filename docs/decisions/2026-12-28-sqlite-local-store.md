# SQLite with full-text search for the local store

## Context

The beta needs a local cache and search that work offline, without a service.

## Decision

SQLite with its full-text search. Which driver to use (the native `better-sqlite3`, the `node:sqlite` module that comes with Node, or another) is decided when the store is built.

## Consequences

One file to back up or delete. A native driver would have to be rebuilt for each Electron version and platform.

## Status

Accepted; driver open
