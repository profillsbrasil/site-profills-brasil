import type { Metadata } from 'next';

import { GridPattern } from '@/components/layout/gridPatternBg';
import { SchemaDaPagina } from '@/components/seo/schemaDaPagina';
import { metadataDaPagina } from '@/lib/seo/metadata';

import BeneficiosGestao from './_components/beneficiosGestao';
import CloudMobilidade from './_components/cloudMobilidade';
import Hero from './_components/hero';
import SolucaoERP from './_components/solucaoERP';

const pagina = {
  titulo: 'Profills ERP',
  descricao:
    'O sistema de gestão que a Profills prepara para pequenos produtores, com emissão de nota fiscal e relatórios sem depender de terceiros.',
  path: '/projetos/profills-erp'
};

export const metadata: Metadata = metadataDaPagina(pagina);

export default function ProfillsERP() {
  return (
    <div className='relative flex min-h-screen w-full flex-col items-center justify-center px-4 py-16'>
      <SchemaDaPagina {...pagina} />
      <GridPattern />

      <Hero />
      <SolucaoERP />
      <BeneficiosGestao />
      <CloudMobilidade />
    </div>
  );
}
