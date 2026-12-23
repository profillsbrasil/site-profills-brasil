import {
  type CategoriaProduto,
  type MaquinaCatalogo,
  maquinasCatalogo
} from '@/lib/data/maquinas';

const packagingTypeMapping = new Map([
  ['cartonada', 'Cartonada'],
  ['pouch', 'Pouch'],
  ['especiais', 'Especiais'],
  ['sache', 'Sachê'],
  ['garrafa', 'Garrafa'],
  ['frasco', 'Frasco'],
  ['fardo', 'Fardo'],
  ['pote', 'Pote']
]);

const productTypeMapping = new Map<string, CategoriaProduto>([
  ['liquidos', 'liquidos'],
  ['viscoso', 'pastosos'],
  ['pastoso', 'pastosos'],
  ['po', 'pos'],
  ['granular', 'graos'],
  ['solido', 'solidos']
]);

/**
 * Recomenda a melhor máquina de prateleira (não-engenharia) do catálogo para
 * a combinação de embalagem + tipo de produto escolhida na UI.
 *
 * A máquina precisa aceitar a embalagem e o produto; entre as que aceitam,
 * vence a de maior capacidade. Sem nenhuma, devolve `null` e a página mostra o
 * formulário de orçamento.
 */
export function getBestMachineRecommendation(
  selectedPackaging: string,
  selectedProductType: string
) {
  const embalagemAlvo = packagingTypeMapping.get(selectedPackaging);
  const categoriaAlvo = productTypeMapping.get(selectedProductType);

  if (!embalagemAlvo || !categoriaAlvo) {
    return null;
  }

  const candidatas = maquinasCatalogo.filter(
    (maquina) =>
      maquina.tipoPagina !== 'engenharia' &&
      maquina.embalagensCompativeis.includes(embalagemAlvo) &&
      aceitaProduto(maquina, categoriaAlvo)
  );

  if (candidatas.length === 0) {
    return null;
  }

  const melhor = candidatas.reduce((atual, candidata) =>
    (candidata.capacidadeMaxima ?? 0) > (atual.capacidadeMaxima ?? 0)
      ? candidata
      : atual
  );

  return { machine: melhor };
}

function aceitaProduto(maquina: MaquinaCatalogo, categoria: CategoriaProduto) {
  const { categorias } = maquina.aplicacoes;
  const recebeEmbalagemFechada = categorias.length === 0;

  return recebeEmbalagemFechada || categorias.includes(categoria);
}

/** Dados do formulário de contato quando não há máquina compatível. */
export interface ContactFormData {
  nome: string;
  email: string;
  empresa: string;
  contato: string;
  detalhes: string;
}

export const initialContactFormData: ContactFormData = {
  nome: '',
  email: '',
  empresa: '',
  contato: '',
  detalhes: ''
};
