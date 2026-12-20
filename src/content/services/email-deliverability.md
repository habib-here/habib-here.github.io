---
title: Email deliverability
summary: SPF, DKIM and DMARC set up and checked, so your mail has a far better chance of reaching the inbox and it gets much harder for anyone to send as your domain.
order: 4
tools: [SPF, DKIM, DMARC, Postfix, Dovecot, Rspamd, DNS]
proof: [postmaster]
work: [servers]
deliverables:
  - "SPF, DKIM and DMARC records set up and checked against every service that sends as you"
  - "A DMARC policy raised step by step, so legitimate mail isn't caught"
  - "A plain reading of your DMARC reports, and what to change next"
short: "email work"
scope: "Deliverability depends partly on your sending habits and list quality, which stay with you. No one can promise the inbox."
ask: "Send me your sending domain and every service that sends mail as it."
---
Good fits: mail going to spam, a store whose order emails don't arrive, a DMARC report you can't read, or a domain that's being spoofed.
