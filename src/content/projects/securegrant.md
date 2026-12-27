---
title: SecureGrant
summary: File sharing where a leaked link is useless, because each one works once, for one session, and expires in 75 seconds.
kind: open-source
order: 41
status: Open source
stack: [Rust, Axum, WebAssembly, SQLite]
repo: https://github.com/habib-here/SecureGrant
stats:
  - { value: "75 s", label: "before an access link expires" }
  - { value: "26 / 26", label: "tests pass, including replayed and stolen links" }
updated: 2026-12-27
---

## What it does

Files are encrypted before they're stored, each with its own key. To open one, you ask for a grant: a signed link that is tied to your session and device, works once and expires in 75 seconds. Use it twice and the server refuses with a 409.

The browser does the decryption in WebAssembly, so the file's key never passes through the page's JavaScript.

## The part that matters

The threat model says what it does not protect against too. That's the part most file-sharing write-ups leave out, and it's the first thing I'd want to read before trusting one.
