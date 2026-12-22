import { defineRule } from '@oxlint/plugins';

import {
  atributo,
  atributoLigado,
  importPadrao,
  nomeDoElemento,
  temSpread
} from '../jsx.ts';

export const imagePrecisaDeSizesRule = defineRule({
  meta: {
    type: 'problem',
    docs: {
      description:
        'Exige `sizes` em todo `Image` de next/image sem `width` fixo.'
    },
    messages: {
      semSizes:
        '`Image` sem `sizes` nem `width` baixa o arquivo na largura original, ou a maior do srcset com `fill`. Declare `sizes` com a largura real do layout; se a altura é que é fixa, use `sizesPelaAltura`.'
    }
  },
  create(context) {
    let image: string | null = null;

    return {
      Program(node) {
        image = importPadrao(node, 'next/image');
      },
      JSXOpeningElement(node) {
        if (image === null || nomeDoElemento(node) !== image) return;

        if (temSpread(node) || atributo(node, 'sizes') !== null) return;

        const larguraFluida = ['fill', 'priority', 'preload'].some((p) =>
          atributoLigado(node, p)
        );

        if (larguraFluida || atributo(node, 'width') === null) {
          context.report({ node, messageId: 'semSizes' });
        }
      }
    };
  }
});
