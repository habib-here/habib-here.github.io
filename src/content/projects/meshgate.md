---
title: Meshgate
summary: Zero trust access across an office, AWS and OCI, with no VPN box and no public SSH.
kind: build
number: "04"
order: 1
status: Open source project
featured: true
withVulnfox: true
stack: [WireGuard, Headscale, nftables, SSH certificates (step-ca), Split DNS, CoreDNS, Prometheus, Terraform for AWS and OCI]
stats:
  - { value: "30 / 30", label: access checks allowed and denied exactly as the policy says }
  - { value: "8 / 8", label: split DNS checks pass }
  - { value: "6 / 6", label: SSH certificate checks, expired certificates refused }
  - { value: "1.1 s", label: to lock out an offboarded laptop }
limits:
  - The three sites are Docker networks on one host.
  - The Terraform for AWS, OCI and Cloudflare is formatted and validated in CI, not applied to a paid account.
videos: { promo: meshgate-promo, promoLength: "1:30", demo: meshgate-demo, demoLength: "1:55" }
updated: 2026-12-16
---

## The problem

A small company had grown into three places at once: a NAS and printers in the office, the app on AWS, and the database on OCI's free tier because it was cheap. Access was a mix of an old site-to-site IPsec tunnel, an OpenVPN box with one shared profile, and SSH keys copied onto laptops.

Nobody could say who could reach the database. Offboarding meant hoping the person hadn't kept the profile. And every time the VPN box went down, the office lost the cloud.

## What I built

| Problem | Fix |
|---|---|
| One VPN box is a single point of failure | Headscale (a self-hosted Tailscale control plane) with WireGuard peer to peer. If the control plane dies, traffic keeps flowing. |
| Sites need open inbound ports | Each site runs a subnet router that only dials out. The AWS and OCI security groups have no inbound rules for it. |
| Nobody knows who can reach what | One policy file decides access, and it's tested as a matrix of allow and deny cases. |
| Cloud firewalls drift from the VPN rules | A small generator writes the AWS security group, OCI NSG and office nftables from the same policy. CI fails if they're stale. |
| SSH keys live forever on laptops | step-ca issues SSH user certificates that last 8 hours at most, and hosts present host certificates, so there's no trust on first use. |
| Internal names only work on the VPN box | Split DNS: MagicDNS for mesh nodes, CoreDNS in OCI for internal names. |
| Outages are found by users | Prometheus and blackbox probe each site over the mesh, with alerts. |

## How I tested it

Every check makes actual TCP connections through the mesh on one Docker host. The access matrix covers 30 allow and deny cases. The SSH tests try the right user, the wrong user, a certificate that's too long, an expired one and a bare key. Then the drills: stop the control plane and existing traffic keeps working, restart a subnet router and the app comes back, remove a policy rule and the developer is cut off, expire a laptop and it's locked out until an admin issues a new key.

## Worth asking me about

1. Why the subnet routers never need an inbound port, even on the cloud side.
2. How one policy file stays the source of truth for three different firewalls.
3. Why short-lived SSH certificates make offboarding a non-event.
