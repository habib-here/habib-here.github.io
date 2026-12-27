---
title: Your pfSense VPN connects, then nothing gets through
description: The tunnel came up and the client got an address, but every ping failed. The fix was one dropdown, and here's how to check yours.
date: 2026-12-27
tags: [pfSense, OpenVPN, Routing]
related: defense-in-depth
service: networks-vpn
---

This one wastes an afternoon because every light is green. The OpenVPN client says it's connected. It has an address. The log ends with "Initialization Sequence Completed". And nothing answers on the other side.

Akash Waris and I hit it while building our [defense in depth network](/projects/defense-in-depth/) on pfSense 2.7.2. The client got 10.0.4.2, and a ping to the tunnel's own gateway at 10.0.4.1 failed.

## What was wrong

We had assigned the OpenVPN server to its own pfSense interface, so we could write firewall rules for it. We also gave that interface a static IPv4 address, the way you would for any other network.

That's the mistake. OpenVPN already manages the address and the routes for its tunnel. With a static address on the same interface, pfSense and OpenVPN each had their own idea of where that network was, and the replies had nowhere to go.

## The fix

1. Open Interfaces and pick the one assigned to your OpenVPN server.
2. Set IPv4 Configuration Type to None, and leave IPv6 at None too.
3. Save and apply.
4. Go to VPN, OpenVPN, then edit and save the server without changing anything. That restarts it with the new interface.
5. Reconnect the client and ping the tunnel gateway first, then something behind it.

That fixed ours straight away. Netgate's documentation says None is the setting for [interfaces whose address is managed some other way](https://docs.netgate.com/pfsense/en/latest/interfaces/configure-ipv4.html), such as a VPN, and that the server needs [that edit and save](https://docs.netgate.com/pfsense/en/latest/vpn/openvpn/assign.html) after its interface is assigned.

## If that isn't it

Check these in order. Each one looks the same from the client's side.

- **Firewall rules.** Connecting only needs the WAN rule. Passing traffic needs a rule on the OpenVPN tab, or on the assigned interface's own tab.
- **The pushed routes.** The client only sends traffic into the tunnel for networks the server told it about. Look at the client's routing table for your office range.
- **Overlapping networks.** If the office and the client's home both use 192.168.1.0/24, the client talks to its own router and never uses the tunnel.
- **The far end's gateway.** A server that uses a different router as its default gateway sends its replies there, and they get lost.

Do changes like this with a second way into the firewall. If you're managing it through the VPN you're fixing, one wrong save locks you out.
