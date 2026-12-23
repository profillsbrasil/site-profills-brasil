import { getBestMachineRecommendation } from '../combinacaoMaquinas';
import { describe, expect, it } from 'vitest';

describe('getBestMachineRecommendation', () => {
  const casos: Array<{
    embalagem: string;
    produto: string;
    embalagemEsperada: string;
  }> = [
    {
      embalagem: 'cartonada',
      produto: 'liquidos',
      embalagemEsperada: 'Cartonada'
    },
    { embalagem: 'pouch', produto: 'liquidos', embalagemEsperada: 'Pouch' },
    {
      embalagem: 'especiais',
      produto: 'pastoso',
      embalagemEsperada: 'Especiais'
    },
    { embalagem: 'sache', produto: 'po', embalagemEsperada: 'Sachê' },
    { embalagem: 'garrafa', produto: 'liquidos', embalagemEsperada: 'Garrafa' },
    { embalagem: 'frasco', produto: 'liquidos', embalagemEsperada: 'Frasco' },
    { embalagem: 'fardo', produto: 'solido', embalagemEsperada: 'Fardo' },
    { embalagem: 'pote', produto: 'pastoso', embalagemEsperada: 'Pote' },
    { embalagem: 'pouch', produto: 'viscoso', embalagemEsperada: 'Pouch' },
    { embalagem: 'sache', produto: 'granular', embalagemEsperada: 'Sachê' }
  ];

  it.each(casos)(
    'recomenda máquina de prateleira compatível para embalagem $embalagem + produto $produto',
    ({ embalagem, produto, embalagemEsperada }) => {
      const recomendacao = getBestMachineRecommendation(embalagem, produto);

      expect(recomendacao).not.toBeNull();
      expect(recomendacao?.machine.tipoPagina).not.toBe('engenharia');
      expect(recomendacao?.machine.embalagensCompativeis).toContain(
        embalagemEsperada
      );
    }
  );

  it.each([
    ['cartonada', 'viscoso'],
    ['cartonada', 'pastoso'],
    ['especiais', 'po'],
    ['especiais', 'granular'],
    ['garrafa', 'po'],
    ['garrafa', 'granular'],
    ['garrafa', 'solido'],
    ['frasco', 'po'],
    ['frasco', 'granular'],
    ['frasco', 'solido'],
    ['pote', 'solido']
  ])(
    'não recomenda máquina que não aceita o produto: %s + %s',
    (embalagem, produto) => {
      expect(getBestMachineRecommendation(embalagem, produto)).toBeNull();
    }
  );

  it('a enfardadeira, que não envasa, serve a qualquer produto', () => {
    for (const produto of ['liquidos', 'viscoso', 'pastoso', 'po', 'granular'])
      expect(
        getBestMachineRecommendation('fardo', produto)?.machine
          .embalagensCompativeis
      ).toContain('Fardo');
  });

  it('retorna null quando embalagem ou produto não existem no vocabulário', () => {
    expect(getBestMachineRecommendation('inexistente', 'liquidos')).toBeNull();
    expect(getBestMachineRecommendation('pouch', 'inexistente')).toBeNull();
    expect(getBestMachineRecommendation('', '')).toBeNull();
  });
});
