# Modelos 3D das embalagens

Como o site mostra um `.glb` e como adicionar um modelo novo.

## Como funciona

O `OptimizedEmbalagem3d` (`components/modelo3d/optimizedEmbalagem3d.tsx`) é o único componente que as rotas usam. Ele recebe uma entrada de `lib/data/embalagens3d.ts`, com `glb`, `cameraOrbit` e `poster`.

```tsx
import dynamic from 'next/dynamic';

import { embalagens3d } from '@/lib/data/embalagens3d';

const OptimizedEmbalagem3d = dynamic(
  () =>
    import('@/components/modelo3d/optimizedEmbalagem3d').then((m) => ({
      default: m.OptimizedEmbalagem3d
    })),
  { ssr: false, loading: () => <div className='h-64 w-full md:h-80' /> }
);

<OptimizedEmbalagem3d
  embalagem={embalagens3d.pouch}
  alt='Modelo 3D - Pouch'
  className='h-64 w-full md:h-80'
  autoRotate={false}
/>;
```

`embalagem` e `alt` são obrigatórias. As regras `profills/dynamic-3d-sem-ssr` e `profills/sem-3d-direto` reprovam o import sem `dynamic`, o `dynamic` sem `loading` (o `loading` leva a mesma altura do `className`, senão a página pula quando o modelo chega) e o `<model-viewer>` fora desta pasta.

O hook `components/modelo3d/hooks/useOptimized3DModel.ts` cuida do carregamento:

- Um `IntersectionObserver` (`threshold` 0,1, `rootMargin` 100px) só importa o `@google/model-viewer` quando o card chega perto da tela.
- O poster fica no card até o modelo carregar.
- Sem WebGL, o hook não importa o `@google/model-viewer` e o card fica no poster. A checagem vem antes de montar o `<model-viewer>` porque o `onError` dele não pega a falha de contexto do three.js, que sai como `unhandledRejection` a cada quadro.
- Cinco segundos depois de a última instância sair da página, o hook limpa o cache.

## Adicionar um modelo

1. Exporte o modelo em `.glb`, abaixo de 2 MB. Use compressão Draco e reduza as texturas se o arquivo passar disso.
2. Grave o arquivo em `public/embalagens-3d/<nome>.glb`.
3. Capture o poster. Ele é o primeiro quadro do `.glb` na `cameraOrbit` escolhida. Grave em `lib/images/embalagens3d/<nome>.webp` e rode `node tools/imagens/recomprimir.ts --aplicar lib/images/embalagens3d/<nome>.webp`.
4. Acrescente a entrada em `lib/data/embalagens3d.ts`, com `glb`, `cameraOrbit` e o import do `poster`.
5. Rode `bun run test`. O `lib/data/maquinas/integridade.test.ts` reprova a máquina que aponta para um `.glb` fora de `public/`.

Mudar a `cameraOrbit` ou o `.glb` de uma entrada pede recapturar o poster. Sem isso, o card pula quando o modelo entra no lugar da imagem.

## Escolher a câmera

O `cameraOrbit` segue o formato do model-viewer: ângulo horizontal, ângulo vertical e distância. Pontos de partida:

| Embalagem         | `cameraOrbit`      |
| ----------------- | ------------------ |
| Caixa             | `40deg 75deg 105%` |
| Garrafa ou frasco | `30deg 80deg 110%` |
| Produto largo     | `50deg 70deg 100%` |
| Vista lateral     | `90deg 75deg 105%` |

## Quando o modelo não aparece

1. Confira o caminho do `glb` na entrada. Ele começa em `/embalagens-3d/`.
2. Abra o console. O hook registra a falha de carregamento com `logger.error`.
3. Confira se o navegador tem WebGL. Sem aceleração de hardware, o card fica no poster de propósito.
