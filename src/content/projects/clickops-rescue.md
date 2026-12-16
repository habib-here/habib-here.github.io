---
title: ClickOps Rescue
summary: Adopting a console-built AWS account into Terraform without a rewrite.
kind: learning
number: "03"
order: 21
status: Learning build
stack: [Terraform import blocks, AWS APIs on LocalStack, Python, Checkov, Trivy, GitHub Actions with OIDC]
stats:
  - { value: "25", label: resources imported, and a re-plan shows no changes }
  - { value: "6 to 0", label: security findings after the fix pass }
  - { value: "2 / 2", label: drift checks caught a console change }
  - { value: "245 / 0", label: Checkov checks passed and failed }
limits:
  - Runs against LocalStack in CI. No real AWS account was used.
  - The production modules (ECS, RDS, ALB, WAF, CloudFront) are validated and scanned, never applied.
  - LocalStack's free tier doesn't enforce IAM, so least privilege is checked by reading and by Checkov, not by a denied call.
videos: { promo: clickops-rescue-promo, promoLength: "1:19", demo: clickops-rescue-demo, demoLength: "1:44" }
updated: 2026-12-16
---

## The problem

"Our AWS was set up in the console by a previous contractor. Nobody knows exactly what's in it and we're scared to touch it."

The usual answer is to rewrite everything in Terraform and cut over. That means downtime, a long freeze, and a rewrite that never quite matches what was running.

## What I built

This takes the other road: adopt what exists exactly as it is, prove that with a plan that changes nothing, and only then fix things, one reviewed plan at a time.

1. An inventory with a read-only role, written to JSON, with findings.
2. Import blocks and variables generated from that inventory.
3. A check that the adoption plan only imports. If it wants to change anything, it stops.
4. A module library for network, storage, IAM, data, ECS Fargate, RDS and the edge.
5. Remote state with locking, and GitHub OIDC with separate plan and apply roles, so no AWS keys are stored.
6. Plans posted on pull requests, applies on merge behind an approval.
7. Nightly drift checks for changed resources and for resources Terraform has never heard of.

## The fixes, as code

After adoption, every fix is its own commented change, so the adoption plan and the fix plan are two readable diffs a reviewer can sign off separately: an over-broad task role scoped to one bucket, SSH open to the world removed in favour of Session Manager, versioning and public access blocks on every bucket, point-in-time recovery on every table, flow logs on, the default security group locked.
