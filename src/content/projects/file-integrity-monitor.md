---
title: File integrity monitor
summary: Watches the folders that matter on a server and records a fingerprint each time a file is added, changed or deleted.
kind: open-source
order: 43
status: Open source
stack: [Python, SHA-256, watchdog, Docker, pytest]
stats:
  - { value: "24 / 24", label: "tests pass" }
limits:
  - "It records changes, it doesn't block them or send an alert by itself. Point your log tool at its output for that."
  - "A renamed file isn't logged as a rename yet, and empty files are skipped."
  - "It starts from now. It doesn't compare against a saved baseline from before."
repo: https://github.com/habib-here/Secure-File-Integrity-Monitor
updated: 2026-12-27
---

## What it does

When a server is broken into, files change: a config gets a new line, a script appears in an upload folder. This keeps a dated record of those changes, so you can answer "what changed, and when?" instead of guessing.

1. It watches the folders you name, and everything inside them.
2. It waits until a file has finished writing, so it never records half of one.
3. It writes the time, the event and the file's SHA-256 fingerprint to a log that is only ever added to.
4. It can check a file against a fingerprint you already trust, and flags a mismatch as critical.

It runs in a small container as a normal user, not root, and opens no ports.

## Where it fits

I'd use this on a single server or an upload folder where a full security suite is too much. On a hardened server it sits next to audit logging, with the log shipped off the machine so an intruder can't clean up after themselves.
