import { globSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const SEGMENTOS_QUE_ESPERAM_O_BANCO = [
  'app/(site)/blog/',
  'app/(standalone)/admin/'
];

describe('loading.tsx', () => {
  it('só existe em rota que espera o banco: em página estática ele esconde o HTML pronto atrás do spinner', () => {
    const emRotaEstatica = globSync('app/**/loading.tsx').filter(
      (arquivo) =>
        !SEGMENTOS_QUE_ESPERAM_O_BANCO.some((segmento) =>
          arquivo.startsWith(segmento)
        )
    );

    expect(emRotaEstatica).toEqual([]);
  });
});
