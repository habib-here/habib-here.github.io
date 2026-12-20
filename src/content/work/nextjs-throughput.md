---
title: A Next.js app that kept timing out behind Cloudflare
result: "71 → 785 req/s"
order: 1
stack: [PM2, NGINX, Cloudflare, Next.js]
page: true
problem: "A Next.js app behind Cloudflare kept timing out."
did: "Traced the timeouts to a PM2 cluster misconfiguration and an nginx conflict, fixed both, and wrote up every change for the client."
outcome: "Throughput went from 71 to 785 requests per second."
---
I traced the timeouts to a PM2 cluster misconfiguration and an nginx conflict. After the fix, throughput went from 71 to 785 requests per second, and the client got written docs of every change.
