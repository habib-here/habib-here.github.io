---
title: Forgeline
summary: A zero trust network for a fictional water and packaging plant, from the internet edge down to the PLCs.
kind: research
number: "11"
order: 30
status: Design only, not built
featured: true
stack: [Purdue model, ISA/IEC 62443, NIST SP 800-207, OPNsense, pfSense, nftables DPI, Zeek, Suricata, Wazuh, Keycloak, Guacamole, NetBox]
stats:
  - { value: "9", label: ISA/IEC 62443 zones }
  - { value: "13", label: conduits, each with an owner firewall and an allow list }
  - { value: "27", label: VLANs, plus a WireGuard overlay }
  - { value: "7", label: scripted attack drills planned }
limits:
  - This is architecture only. Nothing is built yet, and no number in it counts until it's measured.
  - It describes a fictional plant. It's never presented as client or plant work.
figure: { src: /img/forgeline-zones.png, webp: /img/forgeline-zones.webp, width: 1200, height: 1063, alt: "Forgeline zones and conduits diagram. Internet users reach the IT/OT DMZ only through the ZTNA conduit on UDP 51820 and QUIC 443. The DMZ sits between enterprise IT and site operations. Below site operations are the IIoT zone, two production cells, a remote pump station and the safety controller, each behind its own industrial firewall.", caption: "Zones and conduits. Each arrow is one firewall rule set. Design for review, December 2026." }
updated: 2026-12-16
---

## The idea

Most OT security write-ups stop at a DMZ. Forgeline is meant to show zero trust working all the way down to the controllers.

The test setup models a made-up site that treats water and bottles it. That gives two very different production cells: water treatment on Modbus and OPC UA with a higher security target, and a packaging line on S7comm with a lower one. There's also a remote pump station over a WAN link on DNP3, an IIoT zone with retrofit sensors, and a separate safety controller.

## How it's laid out

It follows the Purdue model from level 0 to level 5, with a dual-firewall IT/OT DMZ at level 3.5, and it's cut into ISA/IEC 62443 zones and conduits.

The OT side has no inbound ports at all. The OT connector dials out to the DMZ, and the inner DMZ firewall has zero allow rules from the DMZ into OT.

## Zero trust down to level 1

Every remote session goes through my WireGuard ZTNA control plane, acting as the NIST SP 800-207 policy decision point. It checks identity, phishing-resistant MFA, device posture, an approved change ticket and live SIEM risk before it issues a short-lived WireGuard peer that can reach one jump host and nothing else.

Inside OT, industrial firewalls with deep packet inspection decide which Modbus, S7comm and DNP3 functions may pass and which registers may be written. Writes to PLCs are blocked by default. The control plane opens a write window on the cell firewall only while an approved session is live, and closes it when the session ends or the risk score rises.

## Detection

Zeek with the CISA ICSNPP parsers and Suricata on three network sensors, inline IPS, and Wazuh as the SIEM. A SIEM alert can revoke a live session. Each of the seven planned attack drills names the control that should stop it and the alert that should prove it.
