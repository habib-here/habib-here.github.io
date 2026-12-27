---
title: Closing SSH to the world broke zero attack paths
description: Why a severity-sorted scanner report sent me to the wrong fix first, and what an attack-path view showed instead.
date: 2026-12-14
tags: [Cloud security, AWS, Scanners]
related: sentinel-sweep
---

If you run Prowler, Trivy, Checkov and kube-bench against the same setup, you get hundreds of results in four formats. Most teams sort by the tool's severity label and start at the top.

In my Sentinel Sweep test setup, that would have sent me straight to "SSH open to 0.0.0.0/0". It looks like the scariest row on the list. So I checked what closing it actually does.

## It broke nothing

On its own, closing SSH to the world broke zero of the five attack paths in the test setup. Port 443 still reaches the web app, and the app is where the actual problem lives: an SSRF bug that can read the instance role's credentials through IMDSv1. From there the role leads to account admin.

The chain is three rows in three different reports. An open port from one tool. IMDSv1 from another. An over-broad role from a third. Nobody looking at a sorted list would connect them.

## The one-line fix

Requiring IMDSv2 on the instance breaks that whole path. It's a one-line change in Terraform. SSH should still be closed, but it isn't the fix that matters first.

## What I changed in how I review

I stopped asking "what's the highest severity" and started asking "what's the smallest set of fixes that breaks every path from the internet to something that matters". That's what Sentinel Sweep does: it merges the four scanners into one list, builds the paths, and picks the choke points.

The weights it uses to rank paths are hand-set, so they rank paths rather than predict odds. But the ordering alone changes which ticket gets done on Monday.
