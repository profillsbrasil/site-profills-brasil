import { contactFormSchema } from './contact-form';
import { monteFabricaFormSchema } from './monte-fabrica-form';
import { specificationFormSchema } from './specification-form';
import { describe, expect, it } from 'vitest';

const campos = [
  ['serviços', contactFormSchema.shape.phone],
  ['monte sua fábrica', monteFabricaFormSchema.shape.telefone],
  ['ficha da máquina', specificationFormSchema.shape.telefone]
] as const;

describe.each(campos)('telefone em %s', (_formulario, telefone) => {
  it.each(['(41) 3333-4444', '(41) 99999-8888'])('aceita %s', (numero) => {
    expect(telefone.safeParse(numero).success).toBe(true);
  });

  it.each(['', '(41) 3333-', '(41) 99999'])('recusa "%s"', (numero) => {
    expect(telefone.safeParse(numero).success).toBe(false);
  });
});
