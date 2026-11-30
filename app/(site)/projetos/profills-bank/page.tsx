import type { Metadata } from 'next';

import { GridPattern } from '@/components/layout/gridPatternBg';
import { SchemaDaPagina } from '@/components/seo/schemaDaPagina';
import { metadataDaPagina } from '@/lib/seo/metadata';

import Hero from './_components/hero';
import Instituicao from './_components/instituicao';
import TecnologiaDbaas from './_components/tecnologiaDbaas';

const pagina = {
  titulo: 'Profills Bank',
  descricao:
    'Serviços financeiros digitais com gestão de contas de pagamento, intermediados por parceiros homologados no Banco Central.',
  path: '/projetos/profills-bank'
};

export const metadata: Metadata = metadataDaPagina(pagina);

export default function ProfillsBank() {
  return (
    <div className='relative flex min-h-screen w-full flex-col items-center justify-center px-4 py-16'>
      <SchemaDaPagina {...pagina} />
      <GridPattern />

      <Hero />
      <TecnologiaDbaas />
      <Instituicao />
    </div>
  );
}
