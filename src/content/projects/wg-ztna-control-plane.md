---
title: Zero trust WireGuard control plane
summary: An API-driven control plane that provisions and revokes WireGuard peers, with a tamper-evident audit log.
kind: open-source
order: 40
status: Open source
featured: false
stack: [Python, FastAPI, PostgreSQL, Redis, WireGuard, Rust, QUIC]
repo: https://github.com/habib-here/Automated-Zero-Trust-WireGuard-VPN-Control-Plane
videos: { promo: wg-ztna-control-plane-promo, promoLength: "1:27" }
updated: 2026-12-16
---

## What it does

Most WireGuard setups are a config file and a shared folder of keys. This puts an API in front of WireGuard so peers are created, approved and revoked through one place, with a record of who did what.

1. JWT sign-in with TOTP multi-factor and role-based access.
2. A peer lifecycle state machine, so a peer can't skip from requested to active without approval.
3. IP allocation with row locking, so two requests never get the same address.
4. Live sync with `wg set`, so a revoked peer is gone from the interface straight away.
5. A hash-chained, HMAC-signed audit log that shows any edited or deleted entry.

## History

It started as a team project with Akash and Abdullah. The newer control channel is written in Rust over QUIC. This control plane is also the policy decision point in my [Forgeline](/projects/forgeline/) design.
