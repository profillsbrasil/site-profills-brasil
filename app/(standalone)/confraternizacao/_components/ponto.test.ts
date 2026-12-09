import { type EstadoPonto, transicaoPonto } from './ponto';
import { describe, expect, it } from 'vitest';

const hora = new Date('2026-12-11T14:00:00Z');
const aberto: EstadoPonto = { fase: 'aberto' };

describe('transicaoPonto', () => {
  it('bate, carimba e conclui na ordem, guardando a hora e a origem', () => {
    const batendo = transicaoPonto(aberto, {
      tipo: 'bater',
      hora,
      origem: 'rolagem'
    });

    const carimbado = transicaoPonto(batendo, { tipo: 'carimbar' });
    const batido = transicaoPonto(carimbado, { tipo: 'concluir' });

    expect(batendo).toEqual({ fase: 'batendo', hora, origem: 'rolagem' });
    expect(carimbado).toEqual({ fase: 'carimbado', hora, origem: 'rolagem' });
    expect(batido).toEqual({ fase: 'batido', hora, origem: 'rolagem' });
  });

  it('conclui direto do batendo quando não há coreografia', () => {
    const batendo = transicaoPonto(aberto, {
      tipo: 'bater',
      hora,
      origem: 'botao'
    });

    expect(transicaoPonto(batendo, { tipo: 'concluir' }).fase).toBe('batido');
  });

  it('volta ao batido com a hora salva', () => {
    expect(transicaoPonto(aberto, { tipo: 'restaurar', hora })).toEqual({
      fase: 'batido',
      hora,
      origem: 'salvo'
    });
  });

  it('não bate de novo nem restaura por cima de um ponto em andamento', () => {
    const batendo = transicaoPonto(aberto, {
      tipo: 'bater',
      hora,
      origem: 'botao'
    });

    const outraHora = new Date('2026-12-11T15:00:00Z');

    expect(
      transicaoPonto(batendo, {
        tipo: 'bater',
        hora: outraHora,
        origem: 'rolagem'
      })
    ).toBe(batendo);
    expect(
      transicaoPonto(batendo, { tipo: 'restaurar', hora: outraHora })
    ).toBe(batendo);
    expect(transicaoPonto(aberto, { tipo: 'carimbar' })).toBe(aberto);
  });
});
