import type { Metadata } from 'next';

import { GridPattern } from '@/components/layout/gridPatternBg';
import { SchemaDaPagina } from '@/components/seo/schemaDaPagina';
import { metadataDaPagina } from '@/lib/seo/metadata';

import BeneficiosModelo from './_components/beneficiosModelo';
import Hero from './_components/hero';
import ServicoAssinatura from './_components/servicoAssinatura';

const pagina = {
  titulo: 'Profills Locação',
  descricao:
    'A linha de máquinas envasadoras por mensalidade que a Profills prepara, para quem quer produzir sem imobilizar capital no equipamento.',
  path: '/projetos/profills-locacao'
};

export const metadata: Metadata = metadataDaPagina(pagina);

export default function ProfillsLocacao() {
  return (
    <div className='relative flex min-h-screen w-full flex-col items-center justify-center px-4 py-16'>
      <SchemaDaPagina {...pagina} />
      <GridPattern />

      <Hero />
      <ServicoAssinatura />
      <BeneficiosModelo />
    </div>
  );
}
