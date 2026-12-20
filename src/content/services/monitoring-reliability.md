---
title: Monitoring, alerting and database failover
summary: Monitoring that tells you before a customer does, without paging you for things that need no action. And Postgres failover that's been tested, not assumed.
order: 3
tools: [Prometheus, Alertmanager, Grafana, Loki, Blackbox exporter, PostgreSQL, Patroni, restic]
proof: [lighthouse, quorum, exit-ramp]
work: []
deliverables:
  - "Metrics, uptime and TLS checks for your servers and sites"
  - "Alerts routed by severity, so only what needs action wakes you up"
  - "For Postgres: a failover you have watched happen, with the numbers written down"
short: "monitoring work"
ask: "Send me what you run and the last outage or noisy alert that bothered you."
---
Good fits: no monitoring at all, monitoring so noisy everyone ignores it, backups nobody has tried to restore, or a database "HA setup" that has never actually failed over.
