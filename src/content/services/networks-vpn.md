---
title: VPNs and remote access
headline: A VPN that works, and only opens what each person needs
summary: I fix the one you have, or build a new one on WireGuard for a team, an office or a cloud. Each person gets their own key and can be removed in one step.
order: 1
symptom: The VPN connects, but nothing gets through. Or everyone on it can reach everything.
price: "$199"
priceFor: One new gateway for up to 10 people, tested from outside. A repair, or joining sites and clouds, is quoted in writing.
tools: [WireGuard, OpenVPN, Headscale, pfSense, OpenWrt, nftables, Split DNS, SSH certificates]
proof: [meshgate, wg-ztna-control-plane, defense-in-depth]
work: [wireguard-openvpn]
fits:
  - "A VPN that drops, or connects and passes no traffic"
  - "Offices and clouds that need to reach each other without open ports"
  - "Somebody left, and nobody is sure their access went with them"
deliverables:
  - "The gateway running on your server or router, with a separate profile for every device"
  - "Access rules per person, with the refused paths tested as well as the allowed ones"
  - "A short guide for adding someone, removing a lost device and checking the tunnel"
faq:
  - { q: "WireGuard or OpenVPN?", a: "WireGuard is faster and simpler. Some hotel and office networks block UDP, which WireGuard needs, so I can add OpenVPN over TCP as a second way in." }
  - { q: "Can you fix the VPN I have instead of replacing it?", a: "Yes. I read what's there first, and only rebuild if fixing it would take longer." }
  - { q: "What happens when a laptop is stolen?", a: "You remove its key and it can't connect any more. The guide shows the steps, and everyone else keeps working." }
short: "a VPN"
ask: "Tell me who needs to reach what, from where, and what runs the VPN today."
seoTitle: WireGuard VPN setup and repair
---
