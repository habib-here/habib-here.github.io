---
title: Inkflow
summary: Event-driven OCR that scales to zero and never bills the same file twice.
kind: learning
number: "08"
order: 22
status: Learning build
stack: [S3 and SQS APIs on LocalStack, Kubernetes (kind), KEDA, Calico, Tesseract, OpenTelemetry, Terraform for GCP]
stats:
  - { value: "1,000", label: documents processed, 0 duplicates }
  - { value: "0 to 10 to 0", label: workers scale with the queue on kind }
  - { value: "7 / 7", label: failure-mode checks pass }
  - { value: "$0.0074", label: per 1,000 documents, estimated from Cloud Run list prices }
limits:
  - Runs on LocalStack and kind, not an AWS account.
  - The GCP version passes terraform validate, but the worker has no Pub/Sub handler yet, so it's a design target.
  - Test documents are clean renders, not scanned paper. Actual scans will score lower and cost more.
videos: { promo: inkflow-promo, promoLength: "1:11", demo: inkflow-demo, demoLength: "1:40" }
updated: 2026-12-16
---

## The problem

A team gets scanned invoices, contracts and forms in bursts: nothing for hours, then a few thousand at month end. Their first version took the upload, ran OCR inside the request and wrote the text to a database. It fell over in the ways you'd expect. Uploads tied up the app servers. A slow page meant a timeout, the user uploaded again, and the same file was processed and billed twice. A corrupt PDF crashed a worker and was retried forever. And the servers ran all month to cover the busy days.

## What I built

| Problem | What fixes it |
|---|---|
| Uploads through app servers | Signed upload URLs, so the API never sees the bytes |
| Same file processed twice | The worker only starts by winning a conditional write keyed on document and version. A second delivery is dropped. |
| Poison files retried forever | Files are checked before OCR. Bad input goes straight to the dead-letter queue with the reason. |
| Paying for idle servers | KEDA scales workers on queue depth, from 0 to 10 and back to 0 |
| No idea where time goes | One OpenTelemetry trace runs from the API call through the bucket to each Tesseract page |
| Blast radius | One identity per stage, default-deny network policy, egress to storage and the queue only |
