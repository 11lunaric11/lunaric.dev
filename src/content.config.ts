import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const url = z.url({ protocol: /^https$/ });
const date = z.iso.date();
const localized = z.object({ en: text, de: text }).strict();
const source = { issuer: text, name: text, code: text };
const credentials = defineCollection({
  loader: glob({ base: './src/content/credentials', pattern: '*.md' }),
  schema: z.discriminatedUnion('status', [
    z.object({ ...source, status: z.literal('earned'), date, verify: url, number: text.optional() }).strict(),
    z.object({ ...source, status: z.literal('studying') }).strict(),
  ]),
});

const person = defineCollection({
  loader: glob({ base: './src/content', pattern: 'person.md' }),
  schema: z.object({
    name: text, alias: text, email: z.email(), linkedin: url, github: url,
    yeswehack: url, hackerone: url, securityChecker: url,
    research: z.object({
      updated: date, reports: z.int().positive(), points: z.int().nonnegative(),
      vulnerabilities: z.int().nonnegative(), thanks: z.int().nonnegative(),
      dojo: url, dojoLevel: z.int().positive(),
      privateReports: z.object({
        caption: localized,
        resolved: z.array(z.object({
          title: localized, score: z.number().min(9).max(10),
        }).strict()).min(1),
      }).strict().optional(),
    }),
  }),
});

const profile = defineCollection({
  loader: glob({ base: './src/content/profile', pattern: '*.md' }),
  schema: z.object({
    intro: text, lead: text, languages: text,
    timeline: z.array(z.object({ when: text, title: text, summary: text })).min(1),
  }),
});

const stories = defineCollection({
  loader: glob({ base: './src/content/stories', pattern: '*/record.md',
    generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    category: z.enum(['research', 'projects']), subject: text,
    slug: z.object({ en: text, de: text }), featured: z.boolean().default(false),
    date, dateCaption: localized.optional(),
    status: z.enum(['open', 'merged', 'closed', 'resolved', 'accepted', 'published']),
    source: url, sourceLabel: localized, severity: localized.optional(),
    rewardEUR: z.int().positive().optional(), figure: z.literal('package').optional(),
    advisories: z.array(z.object({
      id: z.string().regex(/^GHSA-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}$/),
      date, severity: z.enum(['low', 'medium', 'high', 'critical']),
      fixed: text, title: localized, detail: localized,
    }).strict()).min(1).optional(),
  }),
});

const translations = defineCollection({
  loader: glob({ base: './src/content/stories', pattern: '*/{en,de}.md' }),
  schema: z.object({ title: text, short: text, lead: text, caption: text.optional() }),
});

export const collections = { person, profile, credentials, stories, translations };
