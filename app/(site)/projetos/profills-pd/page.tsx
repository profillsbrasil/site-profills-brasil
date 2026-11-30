import type { Metadata } from 'next';

import { GridPattern } from '@/components/layout/gridPatternBg';
import { SchemaDaPagina } from '@/components/seo/schemaDaPagina';
import { metadataDaPagina } from '@/lib/seo/metadata';

import Hero from './_components/hero';
import PesquisaDesenvolvimento from './_components/pesquisaDesenvolvimento';
import TecnologiaFavor from './_components/tecnologiaFavor';

const pagina = {
  titulo: 'Profills P&D',
  descricao:
    'A equipe de pesquisa e desenvolvimento da Profills, que projeta as máquinas e testa produto e embalagem antes da linha entrar em produção.',
  path: '/projetos/profills-pd'
};

export const metadata: Metadata = metadataDaPagina(pagina);

export default function ProfillsPD() {
  return (
    <div className='relative flex min-h-screen w-full flex-col items-center justify-center px-4 py-16'>
      <SchemaDaPagina {...pagina} />
      <GridPattern />

      <Hero />
      <PesquisaDesenvolvimento />
      <TecnologiaFavor />
    </div>
  );
}
