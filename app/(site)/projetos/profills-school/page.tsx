import type { Metadata } from 'next';

import { GridPattern } from '@/components/layout/gridPatternBg';
import { SchemaDaPagina } from '@/components/seo/schemaDaPagina';
import { metadataDaPagina } from '@/lib/seo/metadata';

import BeneficiosSociedade from './_components/beneficiosSociedade';
import Hero from './_components/hero';
import ImpactoEducacao from './_components/impactoEducacao';
import MetodologiasEnsino from './_components/metodologiasEnsino';

const pagina = {
  titulo: 'Profills School',
  descricao:
    'Treinamento técnico em envase e operação de máquinas para funcionários, clientes e parceiros da Profills.',
  path: '/projetos/profills-school'
};

export const metadata: Metadata = metadataDaPagina(pagina);

export default function ProfillsSchool() {
  return (
    <div className='relative flex min-h-screen w-full flex-col items-center justify-center px-4 py-16'>
      <SchemaDaPagina {...pagina} />
      <GridPattern />

      <Hero />
      <ImpactoEducacao />
      <MetodologiasEnsino />
      <BeneficiosSociedade />
    </div>
  );
}
