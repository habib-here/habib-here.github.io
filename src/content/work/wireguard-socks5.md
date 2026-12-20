---
title: A travel router that needed a clean way out
result: WireGuard to SOCKS5
order: 2
stack: [WireGuard, SOCKS5, Linux VPS]
problem: "A travel router needed a clean way out through the client's own VPS."
did: "Built a WireGuard to SOCKS5 bridge on the VPS for the router to tunnel through."
summary: "A travel router needed a clean way out through the client's own VPS. I built a WireGuard to SOCKS5 bridge on that server: the router connects over WireGuard, and its traffic leaves through the VPS's SOCKS5 proxy instead of whatever network the router is on."
---
I built a WireGuard to SOCKS5 bridge on the client's VPS so their travel router could tunnel out cleanly.
