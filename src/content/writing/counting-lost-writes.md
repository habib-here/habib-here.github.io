---
title: Your HA Postgres should be able to count its lost writes
description: How I measure failover in my Quorum test setup, from the client's side, instead of trusting the dashboard.
date: 2026-12-15
tags: [PostgreSQL, High availability, Testing]
related: quorum
service: monitoring-reliability
---

A lot of setups are called "HA Postgres". Very few of them can answer the question that matters after a failover: did we lose any orders?

The dashboard will tell you a new leader was elected. It won't tell you whether the writes your app was told succeeded are still there.

## Count from the client

In my Quorum test setup, a probe writes through the front door every 50 ms while a chaos script breaks something. Every write carries a unique sequence number, and the probe keeps a list of every number the database acknowledged.

When the drill is over, it reads the table back from the new leader and compares.

1. **Acknowledged but missing:** this is data loss. The app was told "saved" and it wasn't. This number should be zero, and CI fails the build if it isn't.
2. **Errored but kept:** the client got an error, but the write committed anyway. This is normal around a failover, and it's why apps need retries that are safe to repeat.

## What the drills showed

Across six drills, including killing the leader with SIGKILL and cutting it off the network while it was still running, the probe counted zero acknowledged writes lost. The write gap when the leader is killed is mostly the Patroni leader TTL. A planned switchover skips that wait, which is why maintenance should always use one.

## The honest part

It all runs in Docker on one machine, and production HA needs three hosts in three zones. Clients do see errors during the gap. But the method carries over as is: if you can't count what you lost, you haven't tested your failover yet.
