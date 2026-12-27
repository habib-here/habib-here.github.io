// A three line summary for each project page, taken from that page's own text
// and measured results. Where nothing was measured, the outcome says so.
export const PIO: Record<string, { problem: string; implementation: string; outcome?: string }> = {
  meshgate: {
    problem: 'An office, AWS and OCI joined by an old IPsec tunnel, one shared OpenVPN profile and SSH keys copied onto laptops. Nobody could say who reached the database.',
    implementation: 'Headscale with WireGuard peer to peer, site routers that only dial out, one tested policy file that writes all three firewalls, and 8 hour SSH certificates from step-ca.',
    outcome: '30 of 30 access checks allowed or denied as the policy says, and an offboarded laptop was locked out in 1.1 s.',
  },
  'exit-ramp': {
    problem: 'A small team paying around $190 a month on Heroku, with backups that are whatever the platform keeps.',
    implementation: 'A Hetzner primary, a warm standby on Oracle Cloud\'s free tier, Cloudflare in front, fencing and two witness promotion, and restic backups to two stores.',
    outcome: 'Reads back 5.1 s after site A was killed, writes after 15.6 s, 0 acknowledged writes lost, and 22 of 22 game day checks passed.',
  },
  lighthouse: {
    problem: 'Servers with no monitoring, or monitoring so noisy that one dead host sends fifteen messages.',
    implementation: 'Prometheus, Loki and Alertmanager with severity routing, grouping and inhibition, two custom exporters, and dashboards built from code.',
    outcome: '26 rules pass promtool in CI, 3 of 3 routing tests pass, and the chaos run alerts cleared after recovery.',
  },
  quorum: {
    problem: '"HA Postgres" that has never failed over, so nobody knows what an actual failure loses.',
    implementation: 'A three node Patroni cluster with etcd, a floating IP over two HAProxy nodes, WAL archiving, and a probe that counts every acknowledged write.',
    outcome: '0 acknowledged writes lost across 6 failure drills, a 3.0 s write gap on a planned switchover and 21.2 s when the leader is killed.',
  },
  'sentinel-sweep': {
    problem: 'Four scanners producing hundreds of results a week, sorted by each tool\'s own severity, so the chain that matters is spread across three reports.',
    implementation: 'Parsers, a shared concept map, merge and fold, an attack path graph and a choke point plan that picks the fewest fixes.',
    outcome: '726 raw results became 144 findings, and the 5 recommended fixes broke all 5 attack paths found.',
  },
  postmaster: {
    problem: 'An email SaaS running one VM per customer, with DKIM keys that never rotate and one bad list hurting everyone\'s IP.',
    implementation: 'One shared fleet where each tenant is a YAML file, with per tenant signing keys, IP pools, limits and suppression lists.',
    outcome: '25 of 25 end-to-end checks on Docker Compose and again on kind, with no open relay, backscatter or cross-tenant logins.',
  },
  'agent-control-tower': {
    problem: 'Agents with an API key and no budget, no record of which model answered, and "done" messages for work that never happened.',
    implementation: 'A small gateway with per team budgets and limits, PII swapped for placeholders, and a verifier that checks the promised file.',
    outcome: '30 of 30 end-to-end checks pass, 40 parallel calls on a small budget never overspent, and 0 fake completions accepted.',
  },
  'paved-road': {
    problem: 'Deploys by kubectl from a laptop, no idea which image is running, and every service copying the last one\'s YAML.',
    implementation: 'A Helm chart with safe defaults, closed tenant namespaces, Kyverno admission, signed images from CI and Argo CD.',
    outcome: '11 of 11 Kyverno policy tests pass, and the image is signed with its SBOM attested in the Rekor log.',
  },
  inkflow: {
    problem: 'OCR run inside the upload request, so bursts of scanned documents tied up the app and some files were processed twice.',
    implementation: 'Signed upload URLs, a queue, workers that scale on queue depth with KEDA, conditional writes and a dead letter queue.',
    outcome: '1,000 documents processed with 0 duplicates, workers scaled 0 to 10 to 0, and 7 of 7 failure mode checks passed.',
  },
  'clickops-rescue': {
    problem: 'An AWS account built in the console by someone who left, and a team scared to touch it.',
    implementation: 'A read only inventory, generated import blocks, an adoption plan that may only import, then one reviewed fix at a time.',
    outcome: '25 resources imported with a re-plan showing no changes, and security findings went from 6 to 0 after the fix pass.',
  },
  forgeline: {
    problem: 'Most OT security designs stop at the DMZ and never reach the controllers.',
    implementation: 'A Purdue model layout cut into ISA/IEC 62443 zones and conduits, with my WireGuard control plane as the policy decision point.',
    outcome: 'A design for review, not built. 9 zones, 13 conduits and 7 attack drills are planned.',
  },
  certus: {
    problem: 'Smart home devices are trusted once, when they join, and never checked again.',
    implementation: 'Behaviour scored with Isolation Forest and Markov chain models, with trust following that score over time.',
    outcome: 'In progress, being evaluated on a synthetic 12 user dataset and the CASAS Aruba dataset.',
  },
  securegrant: {
    problem: 'A download link gets forwarded or leaks, and it still works for whoever finds it.',
    implementation: 'Encrypted storage, short lived signed grants that cannot be replayed, and a WASM client that decrypts in the browser.',
    outcome: 'A used link gets a 409, a link from the wrong session gets a 401, and all 26 tests pass.',
  },
  streamfailoverr: {
    problem: 'An IPTV channel goes dark when its stream drops and nothing is lined up behind it.',
    implementation: 'A Dispatcharr plugin that finds matching streams across providers and attaches them as ordered backups.',
    outcome: 'About 10 s to match a test catalog of 49,500 channels and 91,000 streams.',
  },
  'wg-ztna-control-plane': {
    problem: 'WireGuard run from a config file and a shared folder of keys, with no record of who changed what.',
    implementation: 'An API with one-time code sign in, an approval step for every device, locked IP allocation, live sync with wg set and a signed audit log.',
    outcome: 'Open source under AGPL-3.0, with more than 200 automated tests that run on every push.',
  },
  'defense-in-depth': {
    problem: 'A flat network where one hacked web server can reach every desk, and nobody can see the traffic.',
    implementation: 'pfSense in front with everything blocked by default, four separate zones, a proxy that filters requests and scans uploads, and a copy of all traffic sent to Zeek.',
    outcome: 'An SQL injection got a 403, a test virus was deleted before it reached the web server, and a remote client connected over the VPN.',
  },
  'file-integrity-monitor': {
    problem: 'Someone changes a config file or drops a script on a server, and nobody notices for weeks.',
    implementation: 'A small Python agent that watches folders, waits for each file to finish writing, then records its SHA-256 fingerprint with the time.',
    outcome: 'All 24 tests pass, including half-written files, locked files and files deleted while being read.',
  },
};
