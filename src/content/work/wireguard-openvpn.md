---
title: A travel router whose traffic had to leave through another server
result: WireGuard in, OpenVPN out
order: 2
when: October 2026
stack: [WireGuard, OpenVPN, Linux VPS]
problem: "A client's travel router speaks WireGuard, but its traffic had to leave through a provider that offers OpenVPN."
did: "Built a bridge on the client's Linux server: WireGuard in from the router, OpenVPN out to the provider, with a kill switch so nothing leaves if that link drops."
outcome: "Delivered and tested, and it comes back by itself after a reboot."
summary: "I built a bridge on the client's Linux server that takes WireGuard in and sends it out over OpenVPN, with a kill switch. It was delivered, tested and comes back by itself after a reboot."
---
A bridge on the client's Linux server: WireGuard in from a travel router, OpenVPN out, with a kill switch.
