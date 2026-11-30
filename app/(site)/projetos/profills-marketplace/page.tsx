import type { Metadata } from 'next';

import { GridPattern } from '@/components/layout/gridPatternBg';
import { SchemaDaPagina } from '@/components/seo/schemaDaPagina';
import { metadataDaPagina } from '@/lib/seo/metadata';

import Hero from './_components/hero';
import ProblemaDigital from './_components/problemaDigital';
import SolucaoMarketplace from './_components/solucaoMarketplace';

const pagina = {
  titulo: 'Profills Marketplace',
  descricao:
    'O marketplace de insumos que a Profills prepara para ligar produtores, distribuidores e indústrias, com negociação e venda online.',
  path: '/projetos/profills-marketplace'
};

export const metadata: Metadata = metadataDaPagina(pagina);

export default function ProfillsMarketplace() {
  return (
    <div className='relative flex min-h-screen w-full flex-col items-center justify-center px-4 pt-16'>
      <SchemaDaPagina {...pagina} />
      <GridPattern />

      <Hero />
      <ProblemaDigital />
      <SolucaoMarketplace />
    </div>
  );
}
