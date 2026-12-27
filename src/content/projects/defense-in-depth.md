---
title: Defense in depth network
summary: A pfSense network split into four zones, with filtered web traffic, scanned uploads, VPN access and a dashboard of everything that crosses it.
kind: open-source
order: 39
status: Open source
featured: true
builtWith: Muhammad Akash Waris, my VulnFox co-founder
stack: [pfSense, OpenVPN, Open vSwitch, Zeek, Elasticsearch, Kibana, NGINX, ClamAV]
stats:
  - { value: "3 / 3", label: "tests passed: injection refused, test virus deleted, VPN client connected" }
  - { value: "4", label: "separate zones: staff, admin, public servers and VPN" }
limits:
  - "It ran in GNS3 with virtual machines, not on physical switches."
  - "The web filter matches known patterns in the address, so it's a first layer and not a replacement for a full WAF."
  - "Port 80 only. A live site needs HTTPS in front."
repo: https://github.com/waris206/Defense-in-Depth-Network-Security-Architecture
updated: 2026-12-27
---

## What it does

Small companies often run everything on one network: desks, servers, cameras and the Wi-Fi password on the wall. If the web server is hacked, the attacker is already next to everything else. This splits that network up and watches the joins.

| Zone | Who lives there | What it may reach |
|---|---|---|
| Staff | Desks and laptops | The internet, never the admin zone |
| Admin | Zeek and the dashboards | Watched and managed from here only |
| Public | The proxy and web server | Nothing on the staff network |
| VPN | Remote people | The staff network, never the admin zone |

## How traffic gets in

pfSense blocks everything from the internet, then opens two doors: web traffic to the proxy, and OpenVPN on UDP 1194. Known bad addresses are blocked on every interface.

The proxy checks each request and refuses SQL injection and script patterns. Uploads are scanned with ClamAV and deleted if they match, so they never reach the web server.

The switch sends a copy of the traffic to Zeek, which writes logs to Elasticsearch. Kibana shows who talked to whom, over what, and for how long.

## What we tested

1. An SQL injection in the search box got a 403 from the proxy.
2. The EICAR test virus was uploaded, caught and deleted.
3. A Linux client outside the network signed in to the VPN with a certificate and a password, got its address and reached the staff network's gateway.

## The bug worth knowing about

The VPN connected, but nothing passed through it. pfSense had the VPN's interface set to a static address, which fought with the routes OpenVPN was adding. Setting the interface type to None fixed it. If your pfSense VPN connects and then goes silent, look there first.
