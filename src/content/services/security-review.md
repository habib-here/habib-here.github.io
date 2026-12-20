---
title: Security reviews of cloud and servers
summary: A plain look at what's exposed, ranked by what an attacker can actually chain together, with the fixes written out.
order: 5
tools: [Prowler, Trivy, Checkov, kube-bench, nmap]
proof: [sentinel-sweep]
work: []
deliverables:
  - "A list of what's exposed, ranked by what can be chained together"
  - "The fix for each finding, written out as a patch or exact steps"
  - "What I didn't check, said plainly"
short: "a security review"
scope: "Technical reviews only. No compliance paperwork, and no standalone penetration tests."
ask: "Send me what's exposed, which cloud or servers are in scope, and any scanner output you have."
---
Good fits: scanner reports nobody acts on, a server or cloud account set up by someone who has left, or a check before you launch.
