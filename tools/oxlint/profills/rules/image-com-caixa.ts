import { defineRule } from '@oxlint/plugins';
import type { ESTree } from '@oxlint/plugins';

import { atributo, ehTexto, importPadrao, nomeDoElemento } from '../jsx.ts';

function textos(raiz: ESTree.Node | null | undefined) {
  const achados: string[] = [];
  const fila = [raiz];

  while (fila.length > 0) {
    const node = fila.pop();

    if (node?.type === 'Literal' && ehTexto(node.value)) {
      achados.push(node.value);
    } else if (node?.type === 'TemplateLiteral') {
      achados.push(...node.quasis.map((q) => q.value.raw));
    } else if (node?.type === 'JSXExpressionContainer') {
      fila.push(node.expression);
    } else if (node?.type === 'CallExpression') {
      fila.push(...node.arguments);
    } else if (node?.type === 'ConditionalExpression') {
      fila.push(node.consequent, node.alternate);
    } else if (node?.type === 'LogicalExpression') {
      fila.push(node.left, node.right);
    }
  }

  return achados;
}

const ALTURA_FIXA = /^h-(?!auto$)/;

export const imageComCaixaRule = defineRule({
  meta: {
    type: 'problem',
    docs: {
      description:
        'Recusa `Image` de next/image com `w-auto` e `max-h-*` sem altura fixa.'
    },
    messages: {
      semCaixa:
        '`Image` com `w-auto` e `max-h-*` tem caixa 0x0 até o arquivo chegar, e a página pula. Use `w-full object-contain` com o mesmo `max-h-*`, ou uma altura fixa.'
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

        const classes = textos(atributo(node, 'className')?.value).flatMap(
          (texto) => texto.split(/\s+/)
        );

        if (
          classes.includes('w-auto') &&
          classes.some((c) => c.startsWith('max-h-')) &&
          !classes.some((c) => ALTURA_FIXA.test(c))
        ) {
          context.report({ node, messageId: 'semCaixa' });
        }
      }
    };
  }
});
