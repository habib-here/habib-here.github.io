---
title: Monitoring, alerting and database failover
summary: Monitoring that tells you before a customer does, without paging you for things that need no action. And Postgres failover that's been tested, not assumed.
order: 3
tools: [Prometheus, Alertmanager, Grafana, Loki, Blackbox exporter, PostgreSQL, Patroni, restic]
proof: [lighthouse, quorum, exit-ramp]
---
Good fits: no monitoring at all, monitoring so noisy everyone ignores it, backups nobody has tried to restore, or a database "HA setup" that has never actually failed over.
