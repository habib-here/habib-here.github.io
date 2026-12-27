---
title: SPF, DKIM and DMARC for your email
headline: SPF, DKIM and DMARC that agree with each other
summary: Records set up for every service that sends as your domain, then proven with test emails and the headers that come back.
order: 7
symptom: Your invoices and order emails land in spam.
price: "$60"
priceFor: One domain and one sending service. Several senders or your own mail server is quoted in writing.
tools: [SPF, DKIM, DMARC, Postfix, Dovecot, Rspamd, DNS]
proof: [postmaster]
work: [servers]
fits:
  - "Order emails that never arrive"
  - "A DMARC report you can't read"
  - "Someone sending mail as your domain"
deliverables:
  - "Correct SPF, DKIM and DMARC records for each sending service"
  - "Test results showing your mail passes, with the headers to back it up"
  - "A plain reading of your DMARC reports, and a plan for raising the policy safely"
scope: "This fixes the authentication side. Content, sending volume and list quality matter too, and no one can promise the inbox."
faq:
  - { q: "Can DMARC block my own email?", a: "Only if it's enforced too early. I start in monitor mode and raise it once the reports are clean." }
  - { q: "Do you work with Google Workspace, Microsoft 365 and Zoho?", a: "Yes, and with stores and newsletter tools that send for you." }
short: "email problems"
ask: "Tell me your sending domain and every service that sends mail as it."
seoTitle: SPF, DKIM and DMARC setup for email going to spam
---
