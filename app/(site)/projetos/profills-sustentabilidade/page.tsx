import type { Metadata } from 'next';

import { GridPattern } from '@/components/layout/gridPatternBg';
import { SchemaDaPagina } from '@/components/seo/schemaDaPagina';
import { metadataDaPagina } from '@/lib/seo/metadata';

import Alimentacao from './_components/alimentacao';
import DesenvolvimentoFuturo from './_components/desenvolvimentoFuturo';
import Educacao from './_components/educacao';
import Hero from './_components/hero';
import ObjetivosODS from './_components/objetivosODS';

const pagina = {
  titulo: 'Profills Sustentabilidade',
  descricao:
    'Combate ao desperdício de alimentos por embalagem adequada, educação e projetos de consumo consciente.',
  path: '/projetos/profills-sustentabilidade'
};

export const metadata: Metadata = metadataDaPagina(pagina);

export default function ProfillsSustentabilidade() {
  return (
    <div className='relative flex min-h-screen w-full flex-col items-center justify-center px-4 pt-16'>
      <SchemaDaPagina {...pagina} />
      <GridPattern />

      <Hero />

      <Alimentacao />

      <Educacao />

      <DesenvolvimentoFuturo />

      <ObjetivosODS />
    </div>
  );
}
