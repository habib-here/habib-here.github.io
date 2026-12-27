---
title: Monitoring, alerts and database failover
headline: Hear about it before your customers do
summary: Prometheus and Grafana with alerts that only fire when someone has to act, and Postgres failover that's been tried on purpose.
order: 6
symptom: A customer tells you it's down before your monitoring does.
price: "$200"
priceFor: Up to three servers, with uptime and certificate checks and alerts by email or Slack.
tools: [Prometheus, Alertmanager, Grafana, Loki, Blackbox exporter, PostgreSQL, Patroni, restic]
proof: [lighthouse, quorum, exit-ramp]
work: []
fits:
  - "No monitoring at all"
  - "Monitoring so noisy that everyone ignores it"
  - "Backups nobody has restored, or a failover that's never been tested"
deliverables:
  - "Dashboards and checks for your servers, sites and certificates"
  - "Alerts grouped, so one dead host sends one message with a note on what to do"
  - "For Postgres, a failover you've watched happen, with the timings written down"
faq:
  - { q: "Do I need a separate server for monitoring?", a: "It's best, and a small VPS is enough. On a tight budget it can run on a server you already have." }
  - { q: "Would you test failover on my live database?", a: "On a copy first, then once on yours at a time you choose." }
short: "monitoring"
ask: "Tell me what you run and the last outage or noisy alert that bothered you."
seoTitle: Prometheus and Grafana monitoring setup
---
