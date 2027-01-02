import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    assunto: z.enum(['Código', 'Infraestrutura', 'IA', 'Carreira']),
  }),
});

const item = z.object({ titulo: z.string(), texto: z.string() });

const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: z.object({
    nome: z.string(),
    resumo: z.string(),
    situacao: z.string(),
    ordem: z.number(),
    link: z.url().optional(),
    // Só projetos com pagina: true ganham página própria e destaque no início.
    pagina: z.boolean().default(false),
    linha: z.string().optional(),
    destaques: z.array(z.string()).default([]),
    ficha: z.array(z.object({ nome: z.string(), valor: z.string() })).default([]),
    passos: z.array(item).default([]),
    decisoes: z.array(item).default([]),
    textoRelacionado: z.object({ slug: z.string(), chamada: z.string() }).optional(),
  }),
});

export const collections = { blog, projetos };
