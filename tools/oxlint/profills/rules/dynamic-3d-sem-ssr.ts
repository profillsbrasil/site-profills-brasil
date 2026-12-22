import { defineRule } from '@oxlint/plugins';
import type { ESTree } from '@oxlint/plugins';

import { ehTexto, importPadrao } from '../jsx.ts';
import { ehModulo3d } from '../modulos3d.ts';

function fonteDoImport(loader: ESTree.Node) {
  if (
    loader.type !== 'ArrowFunctionExpression' &&
    loader.type !== 'FunctionExpression'
  ) {
    return null;
  }

  const corpo = loader.body;
  let atual: ESTree.Node | null | undefined = corpo;

  if (corpo?.type === 'BlockStatement') {
    atual = null;

    for (const s of corpo.body) {
      if (s.type === 'ReturnStatement') {
        atual = s.argument;
        break;
      }
    }
  }

  while (
    atual?.type === 'CallExpression' &&
    atual.callee.type === 'MemberExpression'
  ) {
    atual = atual.callee.object;
  }

  if (atual?.type === 'ImportExpression' && atual.source.type === 'Literal') {
    return ehTexto(atual.source.value) ? atual.source.value : null;
  }

  return null;
}

function temSsrFalse(opcoes: ESTree.Node | undefined) {
  if (opcoes === undefined) return false;

  if (opcoes.type !== 'ObjectExpression') return 'opcoes-fora-do-literal';

  return opcoes.properties.some(
    (p) =>
      p.type === 'Property' &&
      p.key.type === 'Identifier' &&
      p.key.name === 'ssr' &&
      p.value.type === 'Literal' &&
      p.value.value === false
  );
}

function temLoading(opcoes: ESTree.Node | undefined) {
  if (opcoes?.type !== 'ObjectExpression') return true;

  return opcoes.properties.some(
    (p) =>
      p.type === 'Property' &&
      p.key.type === 'Identifier' &&
      p.key.name === 'loading'
  );
}

export const dynamic3dSemSsrRule = defineRule({
  meta: {
    type: 'problem',
    docs: {
      description:
        'Exige `{ ssr: false }` no `dynamic()` que carrega 3D (three, globo, model-viewer, components/modelo3d), e `loading` no de components/modelo3d.'
    },
    messages: {
      semSsrFalse:
        "`dynamic(() => import('{{fonte}}'))` sem `{ ssr: false }` tenta renderizar WebGL no servidor. Passe `{ ssr: false }`.",
      semLoading:
        "`dynamic(() => import('{{fonte}}'))` sem `loading` não reserva altura, e a página pula quando o modelo chega. Passe um `loading` com a altura final."
    }
  },
  create(context) {
    let dynamic: string | null = null;

    return {
      Program(node) {
        dynamic = importPadrao(node, 'next/dynamic');
      },
      CallExpression(node) {
        if (
          dynamic === null ||
          node.callee.type !== 'Identifier' ||
          node.callee.name !== dynamic
        ) {
          return;
        }

        const [loader, opcoes] = node.arguments;

        if (loader === undefined) return;
        const fonte = fonteDoImport(loader);

        if (fonte === null || !ehModulo3d(fonte, context.cwd, context.filename))
          return;

        if (temSsrFalse(opcoes) === false) {
          context.report({ node, messageId: 'semSsrFalse', data: { fonte } });

          return;
        }

        if (fonte.includes('modelo3d/') && !temLoading(opcoes)) {
          context.report({ node, messageId: 'semLoading', data: { fonte } });
        }
      }
    };
  }
});
