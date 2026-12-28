# Fake provider for most tests, Dovecot for integration, Zoho by hand

## Context

Tests against a real account are slow, flaky and need secrets.

## Decision

Unit tests (Vitest) and interface tests (Playwright) use the fake provider. Integration tests run against Dovecot in Docker in CI. Before each release, a manual check against Zoho.

## Consequences

CI needs no secrets. Zoho-specific behavior is only caught by hand.

## Status

Accepted
