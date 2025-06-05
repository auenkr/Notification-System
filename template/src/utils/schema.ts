import z from 'zod';

export const templateSchema = z.object({
    name: z.string(),
    content: z.string(),
    params: z.string().array()
}).strict();

export const validTemplateSchema = z.object({
    id: z.number(),
    params: z.record(z.string())
}).strict();