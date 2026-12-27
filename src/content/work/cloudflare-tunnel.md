---
title: A self-hosted Next.js site behind a Cloudflare Tunnel that kept throwing origin errors
result: "140 errors in a day, then none"
quote: "Now it's all good. Still no errors."
quoteFrom: "The client, in writing"
order: 1
seoTitle: Cloudflare 520 and 522 errors fixed, client case
stack: [Cloudflare Tunnel, cloudflared, QUIC, mtr, Next.js, PM2, NGINX]
problem: "Visitors kept getting Cloudflare origin errors from a Next.js site hosted on the client's own server: 113 × 520, 16 × 522, 6 × 521 and 5 × 525 in one 24 hour window."
did: "Logged every incident with the apps checked locally, the network path traced to Cloudflare and the tunnel's own events. The apps were healthy each time, so I switched the tunnel from HTTP/2 to QUIC."
outcome: "The client confirmed in writing that the errors stopped and their team saw the tunnels as stable."
page: true
figures:
  - { value: "81/81", small: "local app checks healthy", label: "Across 27 logged incidents, checked directly on the server and bypassing Cloudflare" }
  - { value: "21 → 409 ms", small: "latency to Cloudflare", label: "Baseline against the worst spike, with jitter up to 81 ms and 0% end-to-end loss" }
  - { value: "9 / 17", small: "drops / re-registrations", label: "The tunnel lost its edge connection 9 times and registered again 17 times in one day" }
summary: "I logged 27 incidents in one day, and the apps were healthy in every one. The trouble was on the path to Cloudflare, so I moved the tunnel from HTTP/2 to QUIC, and the client confirmed the errors stopped."
---
Visitors kept getting Cloudflare origin errors (520, 522, 521 and 525) from a Next.js site the client hosted on their own server behind a Cloudflare Tunnel. The obvious suspect was the server.

## Finding where it broke

I set up a watcher that captured each incident as it happened: the apps checked directly on the server, bypassing Cloudflare, a hop by hop trace to the tunnel's edge, and the tunnel's own connection events.

Over one day it logged 27 incidents. In every one the apps answered locally, 81 checks out of 81, the slowest in 4.7 ms. End-to-end loss to Cloudflare stayed at 0%. What moved was latency: a 21 ms baseline jumped as high as 409 ms, with jitter up to 81 ms. Meanwhile the tunnel dropped its edge connection 9 times and registered again 17 times, moving between Cloudflare edges in Karachi, Marseille and Singapore. The problem was the path between the server and Cloudflare, not the apps.

## The fix

The tunnel was running over HTTP/2. I switched cloudflared to QUIC, which handles a jittery path better than HTTP/2 over TCP, and restarted it. Along the way I also fixed a PM2 cluster setup and an nginx conflict on the server.

## Outcome

The client wrote back: "Now it's all good. Still no errors. Team also told me tunnels are fine."
