---
title: Zero trust WireGuard control plane
summary: One place to add, approve and remove WireGuard devices, with an audit log that shows if anyone edited it.
kind: open-source
order: 40
status: Open source
featured: true
builtWith: Muhammad Akash Waris and Abdullah Noman, my VulnFox co-founders
stats:
  - { value: "200+", label: "automated tests, run on every push" }
stack: [Python, FastAPI, PostgreSQL, Redis, WireGuard, Rust, QUIC]
repo: https://github.com/habib-here/Automated-Zero-Trust-WireGuard-VPN-Control-Plane
videos: { promo: wg-ztna-control-plane-promo, promoLength: "1:27" }
updated: 2026-12-27
---

## What it does

Most WireGuard setups are a config file and a shared folder of keys. This puts an API in front of WireGuard so peers are created, approved and revoked through one place, with a record of who did what.

1. Every admin signs in with a password and a one-time code, and each role only sees what it should.
2. A peer lifecycle state machine, so a peer can't skip from requested to active without approval.
3. IP allocation with row locking, so two requests never get the same address.
4. Live sync with `wg set`, so changes don't wait for someone to edit a config file.
5. An audit log where every entry is signed and chained to the last, with signed checkpoints kept outside the database. Edited, deleted or rolled back entries show up.
6. Guessing limits on sign-in that a stranger can't use to lock you out of your own account.

## History

I built it with Muhammad Akash Waris and Abdullah Noman, and it's licensed under AGPL-3.0. A newer control channel in Rust over QUIC isn't in the public repo yet. This control plane is also the policy decision point in my [Forgeline](/projects/forgeline/) design.
