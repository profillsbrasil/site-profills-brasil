import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BotaoEspecialista } from '@/components/indicacao/botaoEspecialista';
import { GridPattern } from '@/components/layout/gridPatternBg';
import { JsonLd } from '@/components/seo/jsonLd';
import { getMaquinaBySlug, maquinasCatalogo } from '@/lib/data/maquinas';
import { familiasEmbalagem } from '@/lib/data/maquinas/familias';
import { tituloDaAba } from '@/lib/seo/metadata';
import { breadcrumbSchema, maquinaSchema } from '@/lib/seo/schemas';
import { OG_IMAGE, SITE_LOCALE, SITE_NAME } from '@/lib/seo/site';

import { AplicacoesProdutos } from './_components/aplicacoesProdutos';
import { Conversao } from './_components/conversao';
import { EmbalagemBloco } from './_components/embalagemBloco';
import { EscopoEngenharia } from './_components/escopoEngenharia';
import { FichaTecnica } from './_components/fichaTecnica';
import { HeroDossie } from './_components/heroDossie';
import { Relacionadas } from './_components/relacionadas';
import SpecificationModal from './_components/specificationModal';
import { SubNavMaquina } from './_components/subNavMaquina';
import { VideoMaquina } from './_components/videoMaquina';
import { VisaoGeral } from './_components/visaoGeral';

interface MaquinaPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return maquinasCatalogo.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: MaquinaPageProps) {
  const { slug } = await params;
  const maquina = getMaquinaBySlug(slug);

  if (!maquina) {
    const vazia: Metadata = {};

    return vazia;
  }

  const url = `/maquinas/${maquina.slug}`;
  const tituloComMarca = `${maquina.seo.titulo} | ${SITE_NAME}`;

  // WARNING: declarar openGraph aqui substitui o do root; sem imagem própria, a página sai sem og:image.
  const imagem = maquina.imagens
    ? {
        url: maquina.imagens.maquina.src,
        width: maquina.imagens.maquina.width,
        height: maquina.imagens.maquina.height,
        alt: maquina.nomeCompleto
      }
    : { url: OG_IMAGE, width: 1200, height: 630, alt: maquina.nomeCompleto };

  const metadata: Metadata = {
    title: tituloDaAba(maquina.seo.titulo),
    description: maquina.seo.descricao,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      title: tituloComMarca,
      description: maquina.seo.descricao,
      images: [imagem]
    },
    twitter: {
      card: 'summary_large_image',
      title: tituloComMarca,
      description: maquina.seo.descricao,
      images: [imagem.url]
    }
  };

  return metadata;
}

export default async function MaquinaPage({ params }: MaquinaPageProps) {
  const { slug } = await params;
  const maquina = getMaquinaBySlug(slug);

  if (!maquina) notFound();

  const familias = familiasEmbalagem
    .filter((familia) =>
      maquina.embalagensCompativeis.includes(familia.embalagem)
    )
    .map(({ slug, titulo }) => ({ slug, titulo }));

  const secoes = [
    { id: 'visao-geral', rotulo: 'Visão geral' },
    ...(maquina.tipoPagina === 'padrao'
      ? [
          { id: 'aplicacoes', rotulo: 'Aplicações' },
          { id: 'embalagem', rotulo: 'Embalagem' },
          { id: 'ficha-tecnica', rotulo: 'Ficha técnica' }
        ]
      : []),
    ...(maquina.tipoPagina === 'engenharia' && maquina.conteudoEngenharia
      ? [{ id: 'escopo', rotulo: 'Escopo' }]
      : []),
    { id: 'contato', rotulo: 'Contato' }
  ];

  return (
    <div className='tema-navy bg-background text-foreground relative min-h-screen w-full pt-16'>
      <JsonLd data={maquinaSchema(maquina)} />
      <JsonLd
        data={breadcrumbSchema([
          { nome: 'Início', path: '/' },
          { nome: 'Máquinas', path: '/maquinas' },
          { nome: maquina.nome, path: `/maquinas/${maquina.slug}` }
        ])}
      />
      <GridPattern />
      <div className='relative z-10'>
        <SubNavMaquina nome={maquina.nome} secoes={secoes}>
          <SpecificationModal
            maquinaSlug={maquina.slug}
            maquinaNome={maquina.nome}
            triggerClassName='h-9 px-4 text-xs'
          />
        </SubNavMaquina>

        <div className='mx-auto w-full max-w-7xl px-4 md:px-8'>
          <HeroDossie maquina={maquina}>
            <SpecificationModal
              maquinaSlug={maquina.slug}
              maquinaNome={maquina.nome}
            />
            <BotaoEspecialista
              mensagem={`Olá! Tenho interesse na ${maquina.nome}.`}
              className='text-muted-foreground hover:text-foreground inline-flex h-12 items-center rounded-xs border border-[rgba(148,178,235,0.4)] px-6 text-sm font-semibold transition-colors'
            />
            {maquina.video && (
              <a
                href='#video'
                className='text-accent px-2 py-2.5 text-sm font-mono'>
                ▶ Ver máquina em operação
              </a>
            )}
          </HeroDossie>
          <VisaoGeral maquina={maquina} />
          <VideoMaquina video={maquina.video} nome={maquina.nome} />
          {maquina.tipoPagina === 'engenharia' &&
            maquina.conteudoEngenharia && (
              <EscopoEngenharia conteudo={maquina.conteudoEngenharia} />
            )}
          {maquina.tipoPagina === 'padrao' && (
            <>
              <AplicacoesProdutos aplicacoes={maquina.aplicacoes} />
              <EmbalagemBloco maquina={maquina} familias={familias} />
              <FichaTecnica maquina={maquina} />
            </>
          )}
          <Conversao maquina={maquina} />
        </div>
        {maquina.tipoPagina === 'padrao' && <Relacionadas maquina={maquina} />}
      </div>
    </div>
  );
}
