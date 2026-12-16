import { getCollection } from 'astro:content';

export async function projects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}
export async function work() {
  return (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
}
export async function posts() {
  return (await getCollection('writing', (p) => !p.data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export async function services() {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}
export const fmtDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
