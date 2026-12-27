---
title: Lighthouse
summary: Monitoring and alerting a small team can actually run, without fifteen alerts for one dead host.
kind: build
number: "01"
order: 3
status: Open source project
featured: true
withVulnfox: true
stack: [Prometheus, Alertmanager, Grafana, Loki, Promtail, Blackbox exporter, Two custom exporters, Ansible]
stats:
  - { value: "26", label: alert and recording rules pass promtool in CI }
  - { value: "3 / 3", label: alert routing tests pass }
  - { value: "All up", label: every scrape target up in the CI smoke run }
  - { value: "3 cleared", label: chaos run alerts resolved after recovery }
limits:
  - Runs on one Docker host with a fake Slack receiver.
  - The email receiver fails on purpose in the test setup, because the test setup has no SMTP server.
  - The Ansible rollout is syntax checked in CI, not run on production servers.
videos: { promo: lighthouse-promo, promoLength: "1:09", demo: lighthouse-demo, demoLength: "1:36" }
updated: 2026-12-16
---

## The problem

Small teams run a handful of VPS and cloud servers with no monitoring. They hear about a full disk, a dead site or an expired TLS certificate from a customer. When they do add monitoring, they get noise: fifteen messages for one dead host, CPU alerts at 3am that need no action.

## What I built

| Area | How |
|---|---|
| Host metrics | node-exporter on every host, scraped over a private network |
| Containers | cAdvisor |
| Uptime, TLS expiry, DNS | blackbox exporter |
| Pending security updates and reboots | a custom textfile collector run by a systemd timer |
| SPF, DMARC and MX health for your domains | a custom exporter, standard library only |
| Log alerts, like SSH brute force and OOM kills | Loki, Promtail and the Loki ruler |
| Alert routing | Alertmanager: critical to Slack and email, warnings to Slack, info to a daily digest, with grouping and inhibition |
| SLOs | multi-window error budget burn rate alerts for every HTTP endpoint |
| Dashboards | Grafana, built from code, with UI edits turned off |
| Agent rollout | an Ansible role that installs node-exporter as a hardened systemd unit and opens the firewall to the monitoring host only |

Every alert rule has a promtool unit test and every route has an amtool test, so a bad change fails in CI, not at 3am.

## What a chaos run looks like

The chaos script takes the demo site down, fakes four security updates and fakes an SSH brute force. Three alerts fire and reach the fake Slack. After recovery they resolve, and one slow-burn SLO warning stays up on purpose: the site is back, but the outage used up a large share of the month's error budget. That's the SLO doing its job.

## Worth asking me about

1. Why the mail exporter leaves a series out instead of reporting 0 when DNS fails, so a resolver outage never pages you about "missing DMARC".
2. Why burn rate alerts replace most threshold alerts.
3. Why inhibition matters more than thresholds for alert fatigue.
