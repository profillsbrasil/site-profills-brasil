import { sizesPelaAltura } from './sizesPelaAltura';
import { describe, expect, it } from 'vitest';

describe('sizesPelaAltura', () => {
  it('calcula a largura de cada faixa pela proporção da imagem', () => {
    expect(sizesPelaAltura({ width: 1200, height: 600 }, 160, 192)).toBe(
      '(min-width: 768px) 384px, 320px'
    );
  });

  it('troca de faixa no corte pedido', () => {
    expect(sizesPelaAltura({ width: 600, height: 600 }, 176, 256, 1024)).toBe(
      '(min-width: 1024px) 256px, 176px'
    );
  });

  it('arredonda para cima, para a imagem não ficar menor que a caixa', () => {
    expect(sizesPelaAltura({ width: 800, height: 631 }, 256, 320)).toBe(
      '(min-width: 768px) 406px, 325px'
    );
  });
});
