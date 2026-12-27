---
title: Exit Ramp
summary: Off Heroku for less, and it keeps running when a whole provider goes down.
kind: build
number: "10"
order: 2
status: Open source project
featured: true
stack: [PostgreSQL streaming replication, Docker Compose, HAProxy, restic, SOPS and age, Terraform for Hetzner, OCI and Cloudflare]
stats:
  - { value: "22 / 22", label: game day checks pass }
  - { value: "5.1 s", label: until reads are back after site A is killed, 15.6 s for writes }
  - { value: "0", label: acknowledged writes lost }
  - { value: "$190 to $12.51", label: a month, a list-price estimate, not a bill }
limits:
  - Both sites run with plain Docker Compose on one machine.
  - HAProxy stands in for Cloudflare in the test setup. Cloudflare's own health checks run less often on lower plans, so failover in production is slower.
  - The provider Terraform is validated in CI, not applied.
  - Replication is asynchronous, so a kill can lose the last moment of writes. This run lost none.
videos: { promo: exit-ramp-promo, promoLength: "1:09", demo: exit-ramp-demo, demoLength: "1:11" }
updated: 2026-12-16
---

## The problem

A small team pays around $190 a month on Heroku for two web dynos, a worker, Postgres and Redis. Their backups are whatever the platform keeps. If the platform has a bad day, so do they.

The usual answer, "move to one cheap VPS", cuts the bill but swaps one single point of failure for a worse one. Now nobody is watching the box either.

## What I built

The app runs on a Hetzner server, a warm standby runs on Oracle Cloud's free tier, and Cloudflare sends users to whichever one is healthy. Backups go to two different object stores, and restores are tested, not assumed.

1. **A cost model** where every price has its source and the date I read it. CI fails if the committed report goes stale.
2. **Health checks that mean "send me traffic".** Each site answers from its own database state and its peer's. An old primary that comes back and finds a newer one fences itself and refuses writes.
3. **Promotion that needs two witnesses.** The standby only promotes when the edge has marked the primary down and it can't reach the primary's database itself. A cut between the two sites alone doesn't promote.
4. **Streaming replication** with a replication slot. Failback is the same script pointed the other way.
5. **Backups the backup host can't delete.** One dump, taken from the standby, goes to two restic repositories. The second is append-only, so a stolen key can add snapshots but not remove them.
6. **Restore tests** that restore the newest snapshot from each store and check the row count.
7. **Secrets in one place**, encrypted with SOPS and age.
8. Origins are locked down. Each firewall allows 443 from Cloudflare's ranges only, WireGuard from the other site only, SSH from operators only.
9. **Cloud-init with no secrets**, because provider metadata is readable from the instance.
10. **A game day** that kills site A with SIGKILL under live traffic and measures what happens.

## The game day

A writer posts every 50 ms through the edge while site A is killed. Reads come back first, writes after the promotion wait, which is on purpose. Then site A is brought back with its old data: it fences itself, refuses a direct write, and the edge keeps traffic on B. Failback wipes A, re-clones it from B and streams as B's standby with the same row count.

## What I'd change for production

The promoter reads HAProxy's stats in the test setup. In production it needs to read Cloudflare's pool health, and I haven't written that reader because I can't test it without a Cloudflare account to test against. A shared fencing record in object storage would also close the last gap in the fence.
