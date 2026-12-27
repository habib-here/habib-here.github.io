---
title: Sentinel Sweep
summary: Four scanners in, a short ranked list of fixes out.
kind: build
number: "07"
order: 5
status: Open source project
withVulnfox: true
stack: [Python, Prowler, kube-bench, Trivy, Checkov, LocalStack, kind]
stats:
  - { value: "726 to 144", label: raw scanner results merged into distinct findings }
  - { value: "5", label: attack paths from the internet found }
  - { value: "5 / 5", label: paths broken by the 5 recommended fixes }
  - { value: "25", label: unit tests pass }
limits:
  - Scans LocalStack, a throwaway kind cluster and deliberately weak test code in the repo. It holds no client data.
  - Path scores use hand-set weights, so they rank paths, they don't predict odds.
  - The path model doesn't cover cross-account trust, VPC peering, Lambda roles or GCP yet.
videos: { promo: sentinel-sweep-promo, promoLength: "1:07", demo: sentinel-sweep-demo, demoLength: "1:44" }
updated: 2026-12-16
---

## The problem

A team runs Prowler on AWS, kube-bench on the cluster, and Checkov or Trivy on their Terraform. Each tool is good. Together they produce hundreds of results a week in four formats, half of them the same problem seen twice, and every list sorted by the tool's own severity label.

So people fix the easy highs, the list never gets shorter, and the one chain that matters most (open port, then IMDSv1, then an admin role) sits as three unrelated rows in three reports.

## What I built

Sentinel Sweep takes the raw output of all four scanners plus a read-only inventory of how things are wired, and gives back one answer: these few fixes break every path from the internet to something that matters, and here are the patches.

1. **Parsers** for all four tools into one finding shape.
2. **A concept map** so `imdsv1` or `public-bucket` means the same thing whichever tool found it.
3. **Code to live linking**, so a Checkov finding in Terraform and a Prowler finding on the running instance become one finding with the file and line attached.
4. **Merge and fold**: the same idea on the same resource is one row, and a check failing on hundreds of snapshots is one row with a count.
5. **An attack-path graph** from the internet to account admin, a node, every Secret, or a bucket.
6. **A choke-point plan** that picks the smallest set of fixes that breaks every path.
7. **Fixes**: Terraform patches that keep comments, YAML edits for manifests, CLI runbook steps, and honest manual steps where a scanner can't know the answer.
8. **A report and weekly diff** with stable finding ids, so new, fixed and still open are exact.
9. **Least-privilege access** for the scans themselves, including a Kubernetes reader the test setup proves can't list Secrets.

## The part I like most

The "what does fixing only this step do" table. In the test setup, closing SSH to the world breaks zero paths on its own, because 443 still reaches the app and the app is where an SSRF bug reads the instance role's keys through IMDSv1. Requiring IMDSv2 breaks that path with a one-line change. A severity-sorted list would have sent you to SSH first.
