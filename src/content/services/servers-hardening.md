---
title: Linux servers, Docker and Cloudflare
summary: Hardened Ubuntu and Debian servers running Docker behind Cloudflare, with the origin locked so it only talks to Cloudflare.
order: 2
tools: [Ubuntu, Debian, Docker, Coolify, NGINX, TLS, Cloudflare, Hetzner, Oracle Cloud, DigitalOcean]
proof: [exit-ramp]
work: [cloudflare-tunnel, servers]
deliverables:
  - "A server set up and hardened before it goes live, or a fix to one that's already running"
  - "The origin locked so web traffic only comes through Cloudflare"
  - "Written notes of every change, so the next person can follow it"
short: "server work"
ask: "Send me the provider, the OS and what sits in front of the server, plus the error you see."
---
Good fits: a new server that needs setting up properly, an app that's slow or timing out behind a proxy, an origin that's reachable when it shouldn't be, or moving off an expensive platform without making things fragile.
