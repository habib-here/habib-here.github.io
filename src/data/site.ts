export const SITE = {
  url: 'https://habib-here.github.io',
  name: 'Habib Ahmed',
  title: 'Habib Ahmed, cloud and network security engineer',
  description:
    'Habib Ahmed is a cloud and network security engineer in Pakistan. WireGuard and zero trust networking, hardened Linux servers, Docker behind Cloudflare, monitoring and HA Postgres.',
  role: 'Cloud and network security engineer',
};

export const LINKS = {
  upwork: 'https://www.upwork.com/freelancers/~010f699ec80aa88a90',
  linkedin: 'https://www.linkedin.com/in/habib-here',
  github: 'https://github.com/habib-here',
  vulnfox: 'https://vulnfox.com',
};

export const NAV = [
  { href: '/projects/', label: 'Projects' },
  { href: '/services/', label: 'Services' },
  { href: '/writing/', label: 'Writing' },
  { href: '/about/', label: 'About' },
  { href: '/certifications/', label: 'Certifications' },
  { href: '/contact/', label: 'Contact' },
];

export const KINDS = {
  lab: { label: 'Lab builds', tag: 'Lab build', blurb: 'Full systems for problems I kept seeing in cloud and DevOps job posts. Personal projects, run in Docker, not client work.' },
  learning: { label: 'Learning builds', tag: 'Learning build', blurb: 'Kubernetes, AWS and GCP. Newer ground for me, so these run against kind and LocalStack, not paid cloud accounts.' },
  research: { label: 'Research and design', tag: 'Research', blurb: 'Longer pieces of work. Each one says plainly how far along it is.' },
  'open-source': { label: 'Open source', tag: 'Open source', blurb: 'Public repos on GitHub that you can read today.' },
} as const;

// verify: a public link where anyone can check the credential. Left empty until
// I have the credential link, so the page never shows a made-up one.
export const CERTS: { name: string; issuer: string; earned: string; covers: string; note?: string; verify?: string; supplementary?: boolean; pending?: boolean }[] = [
  { name: 'BS Computer Science, cyber security', issuer: 'National University of Computer and Emerging Sciences (FAST-NUCES), Islamabad', earned: 'In progress, final year (started 2023)', covers: 'Computer science with a cyber security specialisation', note: 'Final year project: Certus, a continuous trust zero trust architecture for smart home IoT.', pending: true },
  { name: 'OCI 2025 Foundations Associate', issuer: 'Oracle', earned: 'Earned 9 October 2025, valid until 9 October 2027', covers: 'Oracle Cloud Infrastructure fundamentals', verify: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=E66CD85436A11C2DE6BFEDBA45DBB2C95DF7C7BD4A2C06202505E3A758824E8E' },
  { name: 'CJMAP 2.0', issuer: '', earned: '2026', covers: 'Mobile app penetration testing', supplementary: true },
];

export const TOOLS = [
  'WireGuard', 'pfSense', 'OpenWrt', 'nftables', 'Cloudflare', 'NGINX', 'Docker', 'Coolify',
  'Ubuntu and Debian', 'Hetzner', 'Oracle Cloud', 'DigitalOcean', 'Prometheus', 'Grafana',
  'PostgreSQL', 'GitHub Actions', 'Python', 'Rust',
];
