'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';

import { AnimatedContainer } from '@/components/AnimatedContainer';
import type { MaquinaCatalogo } from '@/lib/data/maquinas';
import { cn } from '@/lib/utils';
import { compostosJuntos } from '@/lib/utils/nbsp';
import { sizesPelaAltura } from '@/lib/utils/sizesPelaAltura';

const OptimizedEmbalagem3d = dynamic(
  () =>
    import('@/components/modelo3d/optimizedEmbalagem3d').then((m) => ({
      default: m.OptimizedEmbalagem3d
    })),
  { ssr: false, loading: () => <div className='h-64 w-full md:h-80' /> }
);

export function EmbalagemBloco({
  maquina,
  familias = []
}: {
  maquina: MaquinaCatalogo;
  familias?: { slug: string; titulo: string }[];
}) {
  if (!maquina.imagens) return null;

  return (
    <section id='embalagem' className='scroll-mt-28 py-10 md:py-14'>
      <AnimatedContainer className='flex flex-col items-center gap-8 md:flex-row'>
        <div className='md:w-1/2'>
          <h2 className='text-xl font-bold text-white md:text-2xl'>
            A embalagem que ela entrega
          </h2>
          <dl className='mt-4 max-w-md font-mono'>
            {maquina.specsEmbalagem.map((item) => (
              <div
                key={item.rotulo}
                className='flex items-baseline justify-between gap-4 border-b border-[rgba(148,178,235,0.15)] py-2 last:border-0'>
                <dt className='text-muted-foreground/70 text-[13px] tracking-wider uppercase'>
                  {item.rotulo}
                </dt>
                <dd className='max-w-[60%] text-right text-base text-pretty text-white'>
                  {compostosJuntos(item.valor)}
                </dd>
              </div>
            ))}
          </dl>
          {familias.length > 0 && (
            <p className='text-muted-foreground mt-5 max-w-md text-sm'>
              Compare com as outras máquinas da família:{' '}
              {familias.map((familia, indice) => (
                <span key={familia.slug}>
                  {indice > 0 && ', '}
                  <Link
                    href={`/maquinas/embalagem/${familia.slug}`}
                    className='text-accent font-semibold hover:underline focus-visible:underline focus-visible:outline-none'>
                    {familia.titulo}
                  </Link>
                </span>
              ))}
              .
            </p>
          )}
        </div>

        <div className='relative w-full border border-dashed border-[rgba(148,178,235,0.35)] p-4 md:w-1/2'>
          {maquina.embalagem3d ? (
            <>
              <OptimizedEmbalagem3d
                embalagem={maquina.embalagem3d}
                alt={`Embalagem produzida pela ${maquina.nome}`}
                className='h-64 w-full md:h-80'
              />
              <p className='text-muted-foreground/50 mt-2 text-center font-mono text-xs'>
                ⟲ arraste para girar o modelo 3D
              </p>
            </>
          ) : (
            <Image
              src={maquina.imagens.embalagem}
              alt={`Embalagem produzida pela ${maquina.nome}`}
              sizes={sizesPelaAltura(maquina.imagens.embalagem, 256, 320)}
              className={cn(
                'max-h-64 w-full object-contain md:max-h-80',
                maquina.imagens.embalagemClassName
              )}
            />
          )}
        </div>
      </AnimatedContainer>
    </section>
  );
}
