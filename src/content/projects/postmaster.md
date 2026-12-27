---
title: Postmaster
summary: One shared mail platform instead of one VM per customer, with each tenant's reputation kept apart.
kind: build
number: "06"
order: 6
status: Open source project
withVulnfox: true
stack: [Kubernetes (kind), Postfix, Dovecot, Rspamd, Redis, DKIM rotation, Per-tenant sending pools, Prometheus and Grafana]
stats:
  - { value: "25 / 25", label: end-to-end checks on Docker Compose }
  - { value: "25 / 25", label: again on a kind Kubernetes cluster }
  - { value: "33", label: unit tests pass }
  - { value: "0", label: open relay, backscatter or cross-tenant logins }
limits:
  - The test setup has no internet access. One container plays every receiving mail provider, so no live provider has judged this setup.
  - Pool IPs are documentation addresses. Binding live sending IPs per pool is the main production step, and it's described, not built.
  - Submission trusts the sender address. Production needs per-tenant logins checked against the sender domain.
videos: { promo: postmaster-promo, promoLength: "1:08", demo: postmaster-demo, demoLength: "1:23" }
updated: 2026-12-16
---

## The problem

An email SaaS that runs every customer on their own VM: one Postfix, one Dovecot, one IP and one control panel each. Every new customer is a new server to patch. DKIM keys never get rotated because rotation means logging into fifty boxes. One customer's bad list hurts the IP, and nobody can say which customer is close to a spam block until it happens.

## What I built

One shared mail fleet, with each customer described by a single YAML file. From that file the platform renders routing, limits, mailboxes, DNS records and Kubernetes manifests.

Sending goes through per-tenant limits and IP pools with warm-up. Every message is DKIM-signed with the tenant's own rotating key. Bounces and complaints feed per-tenant suppression lists, and DMARC reports feed a deliverability dashboard.

## What the end-to-end suite proves

| Area | Check |
|---|---|
| Routing | each tenant's mail leaves through its own pool |
| Signing | each message is signed for its own domain and verifies against DNS |
| Return path | every bounce maps back to one tenant |
| Spoofing | a domain no tenant owns is refused at submission |
| Bounces and complaints | the address is suppressed for that tenant only |
| Inbound | MX scans with Rspamd and delivers to the tenant's own Dovecot |
| Backscatter | unknown mailboxes are refused during SMTP, and there's no open relay |
| Isolation | one tenant's login doesn't work on another tenant's server |
| DKIM rotation | the new key is published first, signing switches after the wait, and the next message verifies |
| Limits | going over a limit or the warm-up cap gets a temporary refusal, never a bounce |

## Adding a tenant

Copy one tenant file, change the name, domains and mailboxes, and render again. Rendering fails with a clear message if the file breaks the schema, names an unknown pool or claims a domain another tenant owns.
