import type { StaticImageData } from 'next/image';

import sketchGable from '@/lib/images/blog/sketch-gable.webp';
import sketchPouch from '@/lib/images/blog/sketch-pouch.webp';
import sketchRotativa from '@/lib/images/blog/sketch-rotativa.webp';
import sketchSaches from '@/lib/images/blog/sketch-saches.webp';
import sketchFardo from '@/lib/images/familias/sketch-fardo.webp';
import sketchGaloes from '@/lib/images/familias/sketch-galoes.webp';
import sketchGarrafas from '@/lib/images/familias/sketch-garrafas.webp';

import { maquinasCatalogo } from './index';
import type { tiposEmbalagem } from './tipos-embalagem';

export interface FamiliaEmbalagem {
  slug: string;
  embalagem: (typeof tiposEmbalagem)[number];
  titulo: string;
  seo: { titulo: string; descricao: string };
  introducao: string[];
  /** Desenho de ambientação; as cotas são ilustrativas, não de uma máquina. */
  sketch: { imagem: StaticImageData; alt: string };
}

/**
 * Famílias de máquinas por tipo de embalagem que têm página própria em
 * /maquinas/embalagem/<slug>. Só entra tipo com duas máquinas ou mais; o texto
 * repete o que as fichas do catálogo dizem, sem dado novo.
 */
export const familiasEmbalagem: FamiliaEmbalagem[] = [
  {
    slug: 'sache',
    embalagem: 'Sachê',
    titulo: 'Envasadoras de sachê',
    seo: {
      titulo: 'Envasadoras de sachê: 3 soldas, 4 soldas e stick',
      descricao:
        'Envasadoras de sachê para líquidos, pastosos, pós, grãos e sólidos: 3 soldas, 4 soldas, stick e empacotadeira vertical, de 1.800 a 8.000 unidades por hora.'
    },
    introducao: [
      'A envasadora de sachê recebe a bobina de filme, forma a embalagem, dosa o produto e sela. A Profills fabrica linhas de 3 soldas (TC3SC, TC3SL e TCV), de 4 soldas (TC4S, de 1 a 3 vias), sachê stick de 1 a 4 vias, a Linha TP para líquidos e a empacotadeira vertical PTC Speed para pós e sólidos.',
      'As versões com mais vias produzem mais unidades por hora na mesma máquina: a TC4S vai de 2.000 un/h com 1 via a 6.000 un/h com 3 vias. A dosagem é definida pelo produto, e os filmes compatíveis incluem PET + PE, com ou sem alumínio, BOPP, BOPA e EVOH.'
    ],
    sketch: {
      imagem: sketchSaches,
      alt: 'Desenho técnico ilustrativo de uma envasadora de sachês'
    }
  },
  {
    slug: 'stand-up-pouch',
    embalagem: 'Pouch',
    titulo: 'Envasadoras de stand-up pouch',
    seo: {
      titulo: 'Envasadoras de stand-up pouch',
      descricao:
        'Envasadoras de stand-up pouch para líquidos, pastosos, pós, grãos e sólidos: linhas mecânicas de alta velocidade, pouch pré-formado com tampa, compacta e mini.'
    },
    introducao: [
      'O stand-up pouch é a embalagem flexível que fica em pé no ponto de venda. A Profills fabrica as linhas mecânicas Pouch Speed e Pouch Cartonado, de alta velocidade, a Linha Pouch para pouch pré-formado com tampa rosqueável, a Pouch Compacta para pouch pré-formado em área reduzida e a Pouch Mini para porções menores e amostras.',
      'A Pouch Speed e a Pouch Cartonado trabalham com líquidos, pastosos, pós, grãos e sólidos, com a dosagem definida pelo produto. A Linha Pouch e a Pouch Mini atendem líquidos e pastosos.'
    ],
    sketch: {
      imagem: sketchPouch,
      alt: 'Desenho técnico ilustrativo de uma envasadora de stand-up pouch'
    }
  },
  {
    slug: 'frasco',
    embalagem: 'Frasco',
    titulo: 'Envasadoras de frascos',
    seo: {
      titulo: 'Envasadoras de frascos: linear, rotativa e tribloc',
      descricao:
        'Envasadoras de frascos para líquidos e pastosos: linear de 4 a 8 bicos, rotativa, tribloc de 8 a 24 bicos e frascos tubulares, de 0,5 ml a 5 litros.'
    },
    introducao: [
      'As envasadoras de frascos da Profills atendem recipientes rígidos de 0,5 ml a 5 litros. A linha tem a envasadora horizontal linear de 4, 6 ou 8 bicos, a rotativa, a Tribloc de 8, 12 ou 24 bicos para alta produtividade, a linear com fechamento automático e a de frascos tubulares de 50 a 150 ml.',
      'A alimentação dos frascos pode ser automática ou manual, e o fechamento, automático ou manual conforme o modelo. Todas são comandadas por CLP e IHM touchscreen.'
    ],
    sketch: {
      imagem: sketchRotativa,
      alt: 'Desenho técnico ilustrativo de uma linha de envase de frascos'
    }
  },
  {
    slug: 'garrafa',
    embalagem: 'Garrafa',
    titulo: 'Envasadoras de garrafas',
    seo: {
      titulo: 'Envasadoras de garrafas',
      descricao:
        'Envasadoras de garrafas para líquidos e pastosos: horizontal linear de 4 a 8 bicos, rotativa e tribloc de 8 a 24 bicos, até 5.000 unidades por hora.'
    },
    introducao: [
      'Para garrafas, a Profills fabrica três envasadoras horizontais: a linear de 4, 6 ou 8 bicos, para volumes de 0,1 a 5 litros, a rotativa, para 0,5 a 5 litros, e a Tribloc de 8, 12 ou 24 bicos, para volumes acima de 50 ml.',
      'A linear e a rotativa envasam líquidos e pastosos; a Tribloc é voltada a líquidos em alta produtividade, com fechamento automático integrado.'
    ],
    sketch: {
      imagem: sketchGarrafas,
      alt: 'Desenho técnico ilustrativo de uma envasadora de garrafas'
    }
  },
  {
    slug: 'galao',
    embalagem: 'Galão',
    titulo: 'Máquinas para galões',
    seo: {
      titulo: 'Envasadora e lavadora de galões',
      descricao:
        'Máquinas para galões: envasadora horizontal com dosagem gravimétrica para recipientes de até 25 litros e lavadora de galões reutilizáveis de 10 e 20 litros.'
    },
    introducao: [
      'A Profills fabrica duas máquinas para galões. A envasadora horizontal atende recipientes de até 25 litros com dosagem gravimétrica, alimentação automática, por esteira ou manual, e fechamento automático ou manual.',
      'A máquina de lavagem higieniza galões reutilizáveis de 10 e 20 litros, com alimentação por esteira, cinco bicos de lavagem e cinco bicos para solução de limpeza, e pode ser integrada à linha de reenvase.'
    ],
    sketch: {
      imagem: sketchGaloes,
      alt: 'Desenho técnico ilustrativo de uma envasadora de galões'
    }
  },
  {
    slug: 'cartonada',
    embalagem: 'Cartonada',
    titulo: 'Envasadoras de embalagens cartonadas',
    seo: {
      titulo: 'Envasadoras de embalagem cartonada: gable top e asséptica',
      descricao:
        'Envasadoras de embalagens cartonadas: Linha GT para gable top de 250 a 2.000 ml e Linha Caixas Assépticas para leite e sucos de 100 a 1.000 ml.'
    },
    introducao: [
      'A Profills fabrica duas envasadoras para embalagens cartonadas. A Linha GT envasa em embalagens gable top de 250 a 2.000 ml, com dosagem volumétrica e esterilização por lâmpada germicida ultravioleta, para líquidos, pós, grãos e sólidos.',
      'A Linha Caixas Assépticas integra esterilização, envase e selagem para leite UHT, sucos, cafés e bebidas vegetais não carbonatadas, em volumes de 100 a 1.000 ml.'
    ],
    sketch: {
      imagem: sketchGable,
      alt: 'Desenho técnico ilustrativo de uma envasadora de embalagens cartonadas'
    }
  },
  {
    slug: 'fardo',
    embalagem: 'Fardo',
    titulo: 'Enfardadeiras e envolvedoras',
    seo: {
      titulo: 'Enfardadeira e envolvedora para fim de linha',
      descricao:
        'Máquinas de fim de linha para fardos: enfardadeira TC4U para produtos acabados e envolvedora overlap para conjuntos de garrafas PET.'
    },
    introducao: [
      'No fim de linha, a Profills fabrica duas máquinas que formam fardos. A enfardadeira TC4U agrupa, compacta e sela produtos que já passaram pelo envase primário, com sensores e sistemas de contagem ou pesagem que definem a composição do fardo.',
      'A envolvedora overlap aplica filme ao redor de conjuntos de garrafas PET para formar embalagens secundárias estáveis, para movimentação, armazenagem e expedição.'
    ],
    sketch: {
      imagem: sketchFardo,
      alt: 'Desenho técnico ilustrativo de uma enfardadeira de garrafas'
    }
  }
];

export function getFamiliaBySlug(slug: string) {
  return familiasEmbalagem.find((familia) => familia.slug === slug);
}

export function maquinasDaFamilia(familia: FamiliaEmbalagem) {
  return maquinasCatalogo.filter((maquina) =>
    maquina.embalagensCompativeis.includes(familia.embalagem)
  );
}
