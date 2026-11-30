import type { Metadata } from 'next';

import { GridPattern } from '@/components/layout/gridPatternBg';
import { SchemaDaPagina } from '@/components/seo/schemaDaPagina';
import { metadataDaPagina } from '@/lib/seo/metadata';

import ClientesGrid from './_components/clientesGrid';
import HeroClientes from './_components/heroClientes';
import { NomesClientes } from './_components/nomesClientes';

const pagina = {
  titulo: 'Clientes',
  descricao:
    'Marcas e indústrias que confiam na Profills para suas linhas de envase, embalagem e automação.',
  path: '/clientes'
};

export const metadata: Metadata = metadataDaPagina(pagina);

export default function Clientes() {
  return (
    <div className='relative flex min-h-screen w-full flex-col items-center pb-16'>
      <SchemaDaPagina {...pagina} tipo='CollectionPage' />
      <GridPattern />
      <HeroClientes />
      <ClientesGrid />
      <NomesClientes />
    </div>
  );
}
