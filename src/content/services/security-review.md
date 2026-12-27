---
title: Security reviews of cloud and servers
headline: What's exposed, what to fix first, and how
summary: A plain look at what's exposed, ranked by what an attacker can chain together, with the fixes written out.
order: 8
symptom: A scanner gave you hundreds of findings and no order to fix them in.
tools: [Prowler, Trivy, Checkov, kube-bench, nmap]
proof: [sentinel-sweep]
work: []
fits:
  - "Scanner reports nobody acts on"
  - "A cloud account set up by someone who has left"
  - "A check before you launch"
deliverables:
  - "A list of what's exposed, ranked by what can be chained together"
  - "The fix for each finding, written out as a patch or exact steps"
  - "What I didn't check, said plainly"
scope: "Technical reviews only. No compliance paperwork, and no standalone penetration tests."
faq: []
short: "a security review"
ask: "Tell me which cloud or servers are in scope, and send any scanner output you have."
seoTitle: Cloud and server security review
---
