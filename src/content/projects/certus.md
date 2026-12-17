---
title: Certus
summary: A federated, continuous-trust zero trust architecture for smart home IoT.
kind: research
order: 31
status: Final year project, in progress
stack: [Zero trust, Smart home IoT, Isolation Forest, Markov chains, Digital twin, CASAS Aruba dataset]
updated: 2026-12-16
---

## What it is

My final year project at FAST-NUCES, built with M. Akash Waris and Abdullah Noman and supervised by Dr. Muhammad Asim, with Mr. Shamas Farooq as co-supervisor. Certus is the project's working name.

Smart home devices usually get trusted once, when they join the network, and then never again. Certus treats trust as something a device has to keep earning from how it behaves.

## How it works

Each device's behaviour is scored with Isolation Forest and Markov chain models, and the trust decision follows that score over time instead of a one-off check.

## Where it stands

The project is still in progress, and it's being evaluated on a synthetic 12-user dataset and the CASAS Aruba dataset. I'll add results here once they're measured.
