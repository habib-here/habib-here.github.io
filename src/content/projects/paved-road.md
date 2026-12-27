---
title: Paved Road
summary: A pull request to production path on Kubernetes that refuses unsafe pods.
kind: learning
number: "02"
order: 20
status: Learning build
stack: [Kubernetes, Helm, Argo CD, Kyverno, cosign, Syft, Trivy, Terraform for OKE, Go]
stats:
  - { value: "11 / 11", label: Kyverno policy tests pass }
  - { value: "11", label: chart contract tests pass }
  - { value: "503", label: from readyz while draining, with requests still served }
  - { value: "2", label: Rekor log entries, image signed and SBOM attested }
limits:
  - The kind end-to-end test is written but hasn't run yet.
  - The OKE cluster Terraform is validated, not applied.
videos: { promo: paved-road-promo, promoLength: "1:05", demo: paved-road-demo, demoLength: "1:57" }
updated: 2026-12-16
---

## The problem

A team has a few services, deploys by running `kubectl apply` from someone's laptop, has no idea which image is actually running, and every new service copies the last one's YAML along with its mistakes. They want Kubernetes done properly but can't staff a platform team.

## What I built

One repo that gives an app team a safe default path from a pull request to production.

1. A small Go service that behaves well on Kubernetes: separate liveness and readiness, drains on SIGTERM, metrics, JSON logs, a distroless non-root image.
2. A Helm chart where the safe settings are the defaults, with a values schema that rejects `:latest`, foreign registries and single-replica setups.
3. Tenant namespaces that start closed: restricted Pod Security, deny-all network policy, quotas.
4. Kyverno admission policies: hardened pods only, our registry only, and only images signed by our own CI.
5. A supply chain in GitHub Actions: tests, a Trivy scan, an SBOM, keyless cosign signing and a promotion pull request that pins the new digest.
6. Argo CD app-of-apps that installs and keeps the whole platform in sync.
7. Terraform for a local kind cluster and an Oracle OKE cluster on Always Free nodes.

## Why it's a learning build

Kubernetes platform work is newer ground for me than networks and servers. I'm upfront about which checks have run and where, because a portfolio that claims more than it shows is worse than a small one.
