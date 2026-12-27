---
title: Firewalls, VLANs and dual WAN
headline: Rules that match what you need, and a description of each one
summary: pfSense and OpenWrt set up so staff, guests and devices stay apart, and each internet line carries the traffic you want on it.
order: 4
symptom: Two internet lines and no plan for them, or cameras and guests on the same network as staff.
price: "$199"
priceFor: One pfSense or OpenWrt device. Dual WAN, a VPN on the firewall or a second site is quoted in writing.
tools: [pfSense, OpenWrt, Open vSwitch, VLANs, nftables, OpenVPN, WireGuard]
proof: [defense-in-depth, forgeline]
work: [dual-wan]
fits:
  - "Two internet connections with no rules for which traffic uses which"
  - "Guests, cameras and staff all on one flat network"
  - "A port someone forwarded years ago that nobody remembers"
deliverables:
  - "Firewall rules and VLANs that keep the groups apart"
  - "Port forwards, VPN or dual WAN tested from inside and outside"
  - "A config backup and a plain description of every rule"
faq:
  - { q: "Can this be done remotely?", a: "Yes. If the device isn't reachable yet, someone on site follows my steps while we're on a call." }
  - { q: "Will the internet go down during the change?", a: "Briefly, in a window you choose. I keep a backup to roll back to." }
  - { q: "Do you work with MikroTik or Cisco?", a: "My work is on pfSense and OpenWrt. Ask me first about anything else, and I'll tell you if it isn't a fit." }
short: "a firewall or router"
ask: "Tell me the device, your internet lines and which groups should be kept apart."
seoTitle: pfSense and OpenWrt firewall setup, VLANs and dual WAN
---
