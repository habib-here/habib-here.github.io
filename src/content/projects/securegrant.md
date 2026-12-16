---
title: SecureGrant
summary: Encrypted file storage with short-lived, signed, replay-resistant access grants.
kind: open-source
order: 41
status: Open source
stack: [Rust, Axum, WebAssembly, SQLite]
repo: https://github.com/habib-here/SecureGrant
updated: 2026-12-16
---

## What it does

Files are stored encrypted, and access is given through grants that are short-lived, signed and can't be replayed. A WASM client decrypts in the browser, so the server never needs to see the plain file.

## The part that matters

The threat model says what it does not protect against too. That's the part most file-sharing write-ups leave out, and it's the first thing I'd want to read before trusting one.
