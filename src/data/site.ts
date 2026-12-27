export const SITE = {
  url: 'https://habib-here.github.io',
  name: 'Habib Ahmed',
  title: 'VPN, Linux server and Cloudflare fixes | Habib Ahmed',
  description:
    'Broken VPN, exposed server or Cloudflare errors? Habib Ahmed finds the cause, fixes it and writes down what changed. WireGuard, Linux, Docker, pfSense and monitoring.',
  role: 'Cloud and network security engineer',
};

export const LINKS = {
  upwork: 'https://www.upwork.com/freelancers/~010f699ec80aa88a90',
  linkedin: 'https://www.linkedin.com/in/habib-here',
  github: 'https://github.com/habib-here',
  vulnfox: 'https://vulnfox.com',
};

// Used only in links the visitor clicks. Nothing on this site sends mail by itself.
export const EMAIL = 'habib@vulnfox.com';

export const NAV = [
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Client work' },
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
export const MORE = [
  { href: '/care/', label: 'After the fix' },
  { href: '/writing/', label: 'Writing' },
  { href: '/certifications/', label: 'Certifications' },
];

// Monthly care is sold through VulnFox, at the price and scope on vulnfox.com.
export const CARE = { price: '$149', hours: 5, page: 'https://vulnfox.com/services/ongoing-management' };

export const KINDS = {
  'open-source': { label: 'Code you can read today', tag: 'Open source', blurb: 'Public on GitHub, tests and limits included.' },
  build: { label: 'Open source projects', tag: 'Open source project', blurb: 'Full systems for problems I kept seeing in cloud and DevOps job posts, run in Docker with their tests and limits written down.' },
  learning: { label: 'Learning builds', tag: 'Learning build', blurb: 'Kubernetes, AWS and GCP. Newer ground for me, so these run against kind and LocalStack, not paid cloud accounts.' },
  research: { label: 'Research and design', tag: 'Research', blurb: 'Longer pieces of work. Each one says plainly how far along it is.' },
} as const;

// verify: a public link where anyone can check the credential. Left empty until
// I have the credential link, so the page never shows a made-up one.
// group: main credentials, training badges, or supplementary (security testing,
// earned but outside the infrastructure work I sell). Only facts shown on the
// credential's own page go here; a field the page doesn't show is left out.
export type Cert = { name: string; issuer: string; earned?: string; covers?: string; note?: string; verify?: string; group: 'main' | 'training' | 'supplementary'; pending?: boolean };
export const CERTS: Cert[] = [
  { group: 'main', name: 'BS Computer Science, cyber security', issuer: 'National University of Computer and Emerging Sciences (FAST-NUCES), Islamabad', earned: 'In progress, final year (started 2023)', covers: 'Computer science with a cyber security specialisation', note: 'Final year project: Certus, a continuous trust zero trust architecture for smart home IoT.', pending: true },
  { group: 'main', name: 'OCI 2025 Foundations Associate', issuer: 'Oracle', earned: 'Earned 9 October 2025, valid until 9 October 2027', covers: 'Oracle Cloud Infrastructure fundamentals', verify: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=E66CD85436A11C2DE6BFEDBA45DBB2C95DF7C7BD4A2C06202505E3A758824E8E' },
  { group: 'main', name: "CS50's Introduction to Programming with Python", issuer: 'CS50, Harvard University', earned: '2024', covers: 'Programming in Python', verify: 'https://certificates.cs50.io/679cdc63-7fdd-4b1c-8ada-bc6e65c04511.pdf' },
  { group: 'training', name: 'AWS Academy Graduate, Cloud Foundations', issuer: 'Amazon Web Services Training and Certification', verify: 'https://www.credly.com/badges/76350099-e4a7-43ec-9cc4-273e7c1996f4/public_url' },
  { group: 'training', name: 'AWS Academy Graduate, Cloud Web Application Builder', issuer: 'Amazon Web Services Training and Certification', verify: 'https://www.credly.com/badges/f8004cfa-6eac-4a70-af9d-b0322d6c392c/public_url' },
  { group: 'training', name: 'AWS Academy Graduate, Microservices and CI/CD Pipeline Builder', issuer: 'Amazon Web Services Training and Certification', verify: 'https://www.credly.com/badges/f2fdf07e-c8e3-4916-a6cf-b7fce7534151/public_url' },
  { group: 'supplementary', name: 'CJMAP 2.0', issuer: '', earned: '2026', covers: 'Mobile app penetration testing' },
  { group: 'supplementary', name: 'Ethical Hacker', issuer: 'Cisco', verify: 'https://www.credly.com/badges/db5b8a78-5160-4208-9160-68bf29d02e58/public_url' },
];

export const TOOLS = [
  'WireGuard', 'pfSense', 'OpenWrt', 'nftables', 'Cloudflare', 'NGINX', 'Docker', 'Coolify',
  'Ubuntu and Debian', 'Hetzner', 'Oracle Cloud', 'DigitalOcean', 'Prometheus', 'Grafana',
  'PostgreSQL', 'GitHub Actions', 'Python', 'Rust',
];
