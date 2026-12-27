---
title: Quorum
summary: HA Postgres that proves it keeps your writes, tested by killing the leader on purpose.
kind: build
number: "05"
order: 4
status: Open source project
featured: true
stack: [PostgreSQL 16, Patroni, etcd, HAProxy, keepalived, Redis Sentinel, WAL archiving with point-in-time restore, Prometheus]
stats:
  - { value: "0", label: acknowledged writes lost across 6 failure drills }
  - { value: "3.0 s", label: write gap on a planned switchover }
  - { value: "21.2 s", label: write gap when the leader is killed }
  - { value: "6 s", label: point-in-time restore, the right rows kept }
limits:
  - Everything runs in Docker on one machine. Production HA needs three hosts in three zones.
  - WAL archiving uses the repo's own small archiver so the backup path is readable end to end. In production I'd use WAL-G or pgBackRest.
  - No watchdog in containers, etcd without TLS and simple VRRP auth. Fine for a test setup, each one listed with its production fix.
  - Clients see errors during the gap. The fix is retries in the app or PgBouncer, left out here to keep the measurement honest.
videos: { promo: quorum-promo, promoLength: "1:05", demo: quorum-demo, demoLength: "1:16" }
updated: 2026-12-16
---

## The problem

Plenty of teams say they have "HA Postgres". Then the primary dies, and nobody knows whether the last few seconds of orders survived, how long the app was down, or whether the replica that got promoted was even caught up. The failover was never tested, so the answer is a guess.

## What I built

A three-node Postgres cluster with Patroni and etcd, a floating IP in front of two HAProxy nodes, a Redis Sentinel cache tier, WAL archiving with point-in-time restore, and Prometheus alerts with unit tests.

Then a chaos script that breaks each piece while a probe writes through the front door every 50 ms, and counts exactly what the client was told and what actually survived.

## How the probe counts

Each probe write carries a unique sequence number, and the probe records every number the database acknowledged. After the drill it reads the table back from the new leader.

Acknowledged but missing is the data loss that counts. Errored on the client but committed anyway is expected around a failover, and it's why apps need idempotent retries.

## The drills

A planned switchover, the leader killed with SIGKILL, the leader cut off the network while still running, the synchronous standby killed, the HAProxy node holding the floating IP killed, and the Redis master killed. CI reruns every drill on a fresh runner and fails if a single acknowledged write is lost.

The crash numbers are mostly the Patroni leader TTL. A planned switchover skips that wait, which is why maintenance should always use one.
