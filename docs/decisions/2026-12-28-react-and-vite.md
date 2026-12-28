# React with Vite, built through electron-vite

## Context

The interface has to build both as part of the app and as a static site.

## Decision

React with Vite, using electron-vite for the app and a plain Vite configuration for the demo. ImapFlow for IMAP and Nodemailer for SMTP when those connectors are built. DOMPurify (used under Apache-2.0) to sanitize message HTML, rather than our own sanitizer.

## Consequences

Two build configurations to keep in step. ImapFlow and Nodemailer are only added with the code that uses them.

## Status

Accepted
