import { z } from 'zod';

export const telefoneSchema = z
  .string()
  .min(1, 'Telefone é obrigatório')
  .regex(
    /^\(\d{2}\) \d{4,5}-\d{4}$/,
    'Telefone deve ter o formato (00) 00000-0000'
  );
