---
title: Streamfailoverr
summary: A failover plugin for Dispatcharr that finds backup streams for every channel across IPTV providers.
kind: open-source
order: 42
status: Open source
stack: [Python, Django ORM, Dispatcharr plugin]
stats:
  - { value: "49,500", label: channels in the test catalog }
  - { value: "91,000", label: streams across providers }
  - { value: "10 s", label: about how long matching takes }
repo: https://github.com/habib-here/streamfailoverr
updated: 2026-12-16
---

## What it does

When an IPTV stream drops, the channel goes dark unless something else is lined up behind it. Streamfailoverr finds matching streams for each channel across every provider you have, and attaches them to the channel as ordered backups, so Dispatcharr can fail over on its own.
