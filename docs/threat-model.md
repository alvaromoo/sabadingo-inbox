# Threat model

An email client opens content that anyone in the world can send, and holds the keys to an account that often resets every other password. This file says what is protected, from whom, and how far.

**Status** tells what exists today. "Planned" is a requirement for the piece that will need it, not something you can rely on yet.

## What is protected

- The account password.
- The mail stored on the computer.
- The computer itself.
- The user's privacy: that opening a message tells nobody.

## Who from

- Anyone who sends a message: phishing, tracking, malicious HTML or attachments.
- Someone on the network between the app and the mail server.
- A compromised dependency, within what it can reach.

## Threats and answers

| Threat | Answer | Status |
| --- | --- | --- |
| Script in a message | HTML is sanitized, then shown in a sandboxed frame that can't run scripts, under a Content Security Policy | Done |
| Message code reaching the computer | `contextIsolation`, `sandbox`, no `nodeIntegration`; the interface only has a few typed operations | Done |
| Tracking pixels and remote content | Remote images and other remote content are removed and also blocked by the policy. There is no option to load them yet | Done |
| Deceptive links | Every link shows its real destination and asks before opening. A visible address that doesn't match it is flagged | Done, with limits below |
| Navigation away from the app, new windows, permissions | Refused by the main process | Done |
| Dangerous attachments | Listed by name and size; never opened or run on their own | Done: they can't be opened or saved yet |
| Password theft from disk or logs | Kept in the system keychain only, never in files or logs | Planned |
| Network interception | TLS always verified, with no option to turn it off | Planned |
| Telemetry or a server leaking data | There is neither | Done |

## Limits and accepted risks

- **The local cache will not be encrypted in the beta.** Anyone who can read your user files can read the cached mail.
- **Deceptive link detection is a heuristic.** It catches an address written as text that leads elsewhere. It doesn't catch lookalike domains, or a button that says "Sign in". The destination shown before opening is the real protection.
- **Malware already running on the computer** as the user can read what the user can read.
- **The mail provider** sees your mail: this is not end-to-end encryption.
- **Styles from a message** can change how that message looks, inside its own frame only.
- **A compromised interface** could ask the main process to open any web address. The main process only accepts `http`, `https` and `mailto`.
