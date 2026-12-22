import type { StaticImageData } from 'next/image';

/** `sizes` de imagem com altura fixa e largura automática, em px abaixo e a partir do `corte`. */
export function sizesPelaAltura(
  imagem: Pick<StaticImageData, 'width' | 'height'>,
  altura: number,
  alturaDesktop: number,
  corte = 768
) {
  const proporcao = imagem.width / imagem.height;

  return `(min-width: ${corte}px) ${Math.ceil(alturaDesktop * proporcao)}px, ${Math.ceil(altura * proporcao)}px`;
}
