---
title: Cloudflare 520 to 524 errors
headline: Find out which side is failing, then fix it
summary: Error 520, 521, 522, 524 or 1033, and nobody knows if it's the server, the proxy, the tunnel or the app. I find the break before anyone rebuilds a server that works.
order: 2
symptom: Visitors get a Cloudflare error page, and the server looks fine.
price: "$99"
priceFor: One site and one error code, with the cause in writing. A tunnel or several apps behind the proxy is quoted first.
tools: [Cloudflare, cloudflared, NGINX, TLS, DNS, mtr, PM2, Docker]
proof: []
work: [cloudflare-tunnel]
fits:
  - "Errors that come and go, so they're gone when you look"
  - "An app that's slow or timing out behind a proxy"
  - "An origin that's reachable around Cloudflare when it shouldn't be"
deliverables:
  - "The cause in writing, with the log lines that show it"
  - "The fix, plus what changed and how to undo it"
  - "What to check first if the error ever comes back"
faq:
  - { q: "The error only shows now and then. Can you still find it?", a: "Yes. I record it on the server while it happens, so a short gap is enough." }
  - { q: "Do you need my Cloudflare password?", a: "No. Invite me with limited rights and remove me when we're done. I can often start from the server side without it." }
  - { q: "What if the fault is Cloudflare's or my host's?", a: "That part is outside my reach, but you'll have the evidence to send them." }
short: "a Cloudflare error"
ask: "Tell me the error code, how often it shows and what sits behind Cloudflare."
seoTitle: Cloudflare 520, 521, 522 and 524 error fix
---
