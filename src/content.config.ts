import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project. Add a file here and it gets its own page,
// a card on /projects/ and, if featured, a spot on the home page.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.enum(['build', 'learning', 'research', 'open-source']),
    number: z.string().optional(),
    order: z.number(),
    status: z.string(),
    featured: z.boolean().default(false),
    withVulnfox: z.boolean().default(false),
    stack: z.array(z.string()),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    limits: z.array(z.string()).default([]),
    videos: z
      .object({
        promo: z.string().optional(),
        promoLength: z.string().optional(),
        demo: z.string().optional(),
        demoLength: z.string().optional(),
      })
      .optional(),
    figure: z.object({ src: z.string(), webp: z.string().optional(), width: z.number(), height: z.number(), alt: z.string(), caption: z.string() }).optional(),
    repo: z.string().optional(),
    updated: z.coerce.date(),
  }),
});

// Client work: short results, no page of their own (client names stay out).
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    result: z.string(),
    order: z.number(),
    summary: z.string(),
    problem: z.string().optional(),
    did: z.string().optional(),
    outcome: z.string().optional(),
    page: z.boolean().default(false),
    figures: z.array(z.object({ value: z.string(), small: z.string(), label: z.string() })).default([]),
    stack: z.array(z.string()).default([]),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    related: z.string().optional(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    tools: z.array(z.string()).default([]),
    proof: z.array(z.string()).default([]),
    work: z.array(z.string()).default([]),
    deliverables: z.array(z.string()).default([]),
    short: z.string().optional(),
    scope: z.string().optional(),
    ask: z.string().optional(),
  }),
});

export const collections = { projects, work, writing, services };
