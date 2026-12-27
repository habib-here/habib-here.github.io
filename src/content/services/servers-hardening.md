---
title: Linux server setup and hardening
headline: A server that's closed where it should be, with every change on record
summary: Ubuntu and Debian servers set up or locked down without breaking what runs on them. You can read every setting I changed and how to undo it.
order: 3
symptom: Someone else set up the server, and nobody knows what's open.
price: "$199"
priceFor: One Ubuntu or Debian server. More servers are quoted in writing.
tools: [Ubuntu, Debian, SSH, nftables, Docker, NGINX, TLS, Hetzner, Oracle Cloud, DigitalOcean]
proof: [file-integrity-monitor, exit-ramp]
work: [servers, oracle-ring]
fits:
  - "A new server that's about to go live"
  - "A server somebody else built before they left"
  - "A scanner report that nobody has acted on"
deliverables:
  - "Updates applied, unneeded services off, SSH with keys only and a firewall for the ports you use"
  - "The web origin locked, so it only answers your proxy"
  - "A short report of every change, why it was made and how to undo it"
scope: "Hardening doesn't clean a server that's already compromised. That needs a look first and usually a rebuild, and I'll say so before you pay for the wrong job."
faq:
  - { q: "Will my site go down?", a: "Usually not. Anything that needs a restart happens in a window you choose." }
  - { q: "Could you lock me out by mistake?", a: "I keep a second session open and test new SSH and firewall rules before the old way in is closed." }
  - { q: "Do you work on cloud servers?", a: "Yes, and I check the cloud firewall or security group too, not only the server." }
short: "a server"
ask: "Tell me the provider, the Linux version and what runs on it."
seoTitle: Linux server hardening for Ubuntu and Debian
---
