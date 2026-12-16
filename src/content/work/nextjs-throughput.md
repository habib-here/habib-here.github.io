---
title: A Next.js app that kept timing out behind Cloudflare
result: "71 to 785 req/s"
order: 1
stack: [PM2, NGINX, Cloudflare, Next.js]
---
I traced the timeouts to a PM2 cluster misconfiguration and an nginx conflict. After the fix, throughput went from 71 to 785 requests per second, and the client got written docs of every change.
