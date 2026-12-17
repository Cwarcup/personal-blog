import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    order: z.number(),
    stack: z.array(z.string()),
    role: z.string(),
    sourceUrl: z.string().url().optional(),
    figure: z.object({
      src: z.string(),
      alt: z.string().min(1),
      kind: z.enum(['diagram', 'screenshot']),
    }),
  }),
})

export const collections = { work }
