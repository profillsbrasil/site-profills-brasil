import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { GridPattern } from '@/components/layout/gridPatternBg';
import { JsonLd } from '@/components/seo/jsonLd';
import {
  familiasEmbalagem,
  getFamiliaBySlug,
  maquinasDaFamilia
} from '@/lib/data/maquinas/familias';
import { metadataDaPagina } from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  catalogoSchema,
  paginaSchema
} from '@/lib/seo/schemas';

import { LinksFamilias } from '../../_components/linksFamilias';
import { TabelaMaquinas } from '../../_components/tabelaMaquinas';

interface FamiliaPageProps {
  params: Promise<{ tipo: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return familiasEmbalagem.map((familia) => ({ tipo: familia.slug }));
}

export async function generateMetadata({ params }: FamiliaPageProps) {
  const { tipo } = await params;
  const familia = getFamiliaBySlug(tipo);

  if (!familia) {
    const vazia: Metadata = {};

    return vazia;
  }

  return metadataDaPagina({
    titulo: familia.seo.titulo,
    descricao: familia.seo.descricao,
    path: `/maquinas/embalagem/${familia.slug}`
  });
}

const milhar = new Intl.NumberFormat('pt-BR');

export default async function FamiliaPage({ params }: FamiliaPageProps) {
  const { tipo } = await params;
  const familia = getFamiliaBySlug(tipo);

  if (!familia) notFound();

  const maquinas = maquinasDaFamilia(familia);
  const path = `/maquinas/embalagem/${familia.slug}`;

  const capacidades = maquinas.flatMap((maquina) =>
    maquina.capacidadeMaxima ? [maquina.capacidadeMaxima] : []
  );

  return (
    <div className='tema-navy bg-background text-foreground relative min-h-screen w-full px-4 pt-24 pb-16 md:px-6 md:pt-28'>
      <JsonLd
        data={paginaSchema({
          titulo: familia.titulo,
          descricao: familia.seo.descricao,
          path,
          tipo: 'CollectionPage'
        })}
      />
      <JsonLd data={catalogoSchema(maquinas, familia.titulo)} />
      <JsonLd
        data={breadcrumbSchema([
          { nome: 'Início', path: '/' },
          { nome: 'Máquinas', path: '/maquinas' },
          { nome: familia.titulo, path }
        ])}
      />
      <GridPattern />
      <div className='relative z-10 mx-auto w-full max-w-7xl'>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12'>
          <div className='lg:w-[55%]'>
            <Link
              href='/maquinas'
              className='text-muted-foreground/70 hover:text-accent focus-visible:text-accent font-mono text-[13px] tracking-wider uppercase transition-colors focus-visible:outline-none'>
              Catálogo de máquinas
            </Link>
            <h1 className='mt-3 text-3xl leading-tight font-bold text-balance text-white md:text-5xl'>
              {familia.titulo}
            </h1>
            <div className='text-muted-foreground mt-5 flex flex-col gap-4 text-base text-pretty md:text-lg'>
              {familia.introducao.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
          </div>
          <Image
            src={familia.sketch.imagem}
            alt={familia.sketch.alt}
            preload
            sizes='(min-width: 1024px) 560px, 100vw'
            className='mx-auto w-full max-w-xl mix-blend-screen lg:w-[45%]'
          />
        </div>

        <h2 className='mt-10 text-xl font-bold text-white md:text-2xl'>
          {maquinas.length} máquinas, de{' '}
          {milhar.format(Math.min(...capacidades))} a{' '}
          {milhar.format(Math.max(...capacidades))} unidades por hora
        </h2>
        <div className='mt-5'>
          <TabelaMaquinas maquinas={maquinas} />
        </div>
        <p className='text-muted-foreground/70 mt-3 text-sm'>
          Capacidade máxima conforme o catálogo 2026; o valor real depende do
          produto, da embalagem e da configuração.
        </p>

        <h2 className='mt-10 text-xl font-bold text-white md:text-2xl'>
          Outras embalagens
        </h2>
        <div className='mt-4'>
          <LinksFamilias atual={familia.slug} />
        </div>
        <p className='text-muted-foreground mt-6 max-w-3xl text-base'>
          Ainda não sabe qual máquina atende o seu produto?{' '}
          <Link
            href='/montar-maquina'
            className='text-accent font-semibold hover:underline focus-visible:underline focus-visible:outline-none'>
            Monte sua máquina
          </Link>{' '}
          informando a embalagem e o produto.
        </p>
      </div>
    </div>
  );
}
