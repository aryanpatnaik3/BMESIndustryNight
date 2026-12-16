import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { industries, sizes, tierNames, positionTypes, positionStatuses } from './lib/taxonomy';

const companies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/companies' }),
  schema: z
    .object({
      name: z.string(),
      tagline: z.string().max(110),
      website: z.url(),
      /** Optional path to a logo in /public. Without one, a monogram is drawn from `brandColor`. */
      logo: z.string().optional(),
      logoAlt: z.string().optional(),
      brandColor: z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/)
        .default('#22468E'),
      industry: z.enum(industries),
      size: z.enum(sizes),
      hqLocation: z.string(),
      majorsSought: z.array(z.string()).min(1),
      tier: z.enum(tierNames).default('Standard'),
      table: z.number().int().positive().optional(),
      positions: z
        .array(
          z.object({
            title: z.string(),
            type: z.enum(positionTypes),
            status: z.enum(positionStatuses),
            location: z.string().optional(),
            link: z.url().optional(),
            deadline: z.string().optional(),
          }),
        )
        .default([]),
      representatives: z
        .array(
          z.object({
            name: z.string(),
            title: z.string(),
            photo: z.string().optional(),
            linkedin: z.url().optional(),
            email: z.email().optional(),
            uciAlum: z.boolean().default(false),
          }),
        )
        .default([]),
      year: z.number().int(),
    })
    .refine((c) => !c.logo || !!c.logoAlt, {
      message: 'logoAlt is required when a logo is provided',
      path: ['logoAlt'],
    }),
});

export const collections = { companies };
