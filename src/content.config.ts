import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    date: z.coerce.date().optional(),
    // Planned posts show on the front page as "coming soon" teasers and get no page of their own.
    status: z.enum(['planned', 'published']).default('planned'),
  }),
});

export const collections = { blog };
