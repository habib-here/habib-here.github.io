---
title: VPNs, tunnels and zero trust access
summary: WireGuard site-to-site and remote access, tunnels out of awkward networks, and access that's decided by one policy instead of a shared profile.
order: 1
tools: [WireGuard, Headscale, pfSense, OpenWrt, nftables, SOCKS5, Split DNS, SSH certificates]
proof: [meshgate, wg-ztna-control-plane, forgeline]
work: [wireguard-socks5, dual-wan]
deliverables:
  - "WireGuard configs for each site or person, with the firewall rules that go with them"
  - "An access policy written down in one place, with the deny cases tested"
  - "A short runbook: how to add someone, remove someone and check it worked"
short: "VPN and access work"
ask: "Send me your sites or clouds, who needs to reach what, and what you run for VPN today."
---
Good fits: a VPN box that keeps falling over, offices and clouds that need to reach each other without open ports, a router that needs to tunnel out, or offboarding that currently means hoping someone deleted a file.
