import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/proyectos', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      title_en: z.string().optional(),
      year: z.number(),
      tipo: z.enum(['arq', 'con', 'ase', 'lic']),
      orden: z.number().default(999),
      programa: z.array(z.enum(['vu', 'vc', 'edu', 'cul', 'eqp', 'com', 'esp'])).default([]),
      portada: image(),
      bajada: z.string().default(''),
      bajada_en: z.string().default(''),
      ubicacion: z.string().optional(),
      superficie: z.string().optional(),
      mandante: z.string().optional(),
      estado: z.string().optional(),
      colaboradores: z.string().optional(),
      fotografia: z.string().optional(),
      fotografia_url: z.string().url().optional(),
      imagenes: z
        .array(z.object({ imagen: image(), invertir: z.boolean().default(false) }))
        .default([]),
      oculto: z.boolean().default(false),
    }),
});

const prensa = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/prensa', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      fecha: z.string(),
      year: z.number(),
      tipo: z.enum(['per', 'lib', 'otr']).default('lib'),
      orden: z.number().default(999),
      portada: image(),
      imagenes: z.array(image()).default([]),
    }),
});

export const collections = { proyectos, prensa };
