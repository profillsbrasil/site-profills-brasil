import { validateDocument } from '@/lib/utils/validate-document';

import { telefoneSchema } from './telefone';
import { z } from 'zod';

export const catalogRequestSchema = z.object({
  name: z
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(120, 'Nome muito longo'),
  document: z
    .string()
    .min(1, 'CPF ou CNPJ é obrigatório')
    .refine(validateDocument, 'CPF ou CNPJ inválido'),
  phone: telefoneSchema,
  email: z.email('E-mail inválido').max(180, 'E-mail muito longo')
});

export type CatalogRequestData = z.infer<typeof catalogRequestSchema>;
