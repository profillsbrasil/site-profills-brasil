import { Suspense } from 'react';

import type { Metadata } from 'next';
import Image from 'next/image';

import { SchemaDaPagina } from '@/components/seo/schemaDaPagina';
import fabricaBg from '@/lib/images/extras/FabricaRemderNew.png';
import { metadataDaPagina } from '@/lib/seo/metadata';

import { CatalogForm } from './_components/catalog-form/CatalogForm';
import { ExpiredBannerDaUrl } from './_components/catalog-form/components/ExpiredBannerDaUrl';

const pagina = {
  titulo: 'Solicitar o catálogo 2026',
  descricao:
    'Receba o catálogo completo da Profills por e-mail: 35 máquinas envasadoras e embaladoras com ficha técnica, capacidade e tipos de embalagem.',
  path: '/download'
};

export const metadata: Metadata = metadataDaPagina(pagina);

export default function DownloadPage() {
  return (
    <main className='relative flex min-h-screen w-full items-center justify-center overflow-hidden'>
      <SchemaDaPagina {...pagina} />
      <Image
        src={fabricaBg}
        alt=''
        fill
        priority
        placeholder='blur'
        sizes='100vw'
        className='object-cover'
      />
      <div className='absolute inset-0 bg-gradient-to-b from-slate-900/65 to-slate-950/85' />

      <div className='relative z-10 flex w-full flex-col items-center px-4 py-16 sm:py-24'>
        <Suspense fallback={null}>
          <ExpiredBannerDaUrl />
        </Suspense>
        <CatalogForm />
      </div>
    </main>
  );
}
