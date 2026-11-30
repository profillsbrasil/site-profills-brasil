import Image from 'next/image';
import Link from 'next/link';

import { BlurFade } from '@/components/ui/blur-fade';
import etapaConsultoria from '@/lib/images/home/etapa-consultoria.webp';
import etapaFabricacao from '@/lib/images/home/etapa-fabricacao.webp';
import etapaInstalacao from '@/lib/images/home/etapa-instalacao.webp';
import etapaProjeto from '@/lib/images/home/etapa-projeto.webp';
import linhaIsometrica from '@/lib/images/home/linha-isometrica.webp';
import { cn } from '@/lib/utils';

import { ArrowRight } from 'lucide-react';

const ETAPAS = [
  {
    nome: 'Consultoria técnica',
    detalhe: 'especializada',
    desenho: etapaConsultoria
  },
  {
    nome: 'Projeto personalizado',
    detalhe: 'para sua necessidade',
    desenho: etapaProjeto
  },
  {
    nome: 'Fabricação',
    detalhe: 'de máquinas sob medida',
    desenho: etapaFabricacao
  },
  {
    nome: 'Instalação',
    detalhe: 'e treinamento completo',
    desenho: etapaInstalacao
  }
];

export default function CtaMonteSuaFabrica() {
  return (
    <section className='relative z-10 px-4 py-12 md:py-16'>
      <BlurFade delay={0.1} inView className='mx-auto max-w-6xl'>
        <div className='relative rounded-xs border border-dashed border-[rgba(148,178,235,0.3)] bg-slate-900/60'>
          <span
            aria-hidden
            className='absolute -top-px -left-px z-10 size-2 border-t border-l border-accent'
          />
          <span
            aria-hidden
            className='absolute -right-px -bottom-px z-10 size-2 border-r border-b border-accent'
          />

          <div className='grid md:grid-cols-[5fr_6fr]'>
            <div className='flex flex-col items-start justify-center gap-3.5 p-6 md:p-7'>
              <h2 className='text-3xl font-extrabold tracking-tight text-balance text-white md:text-4xl md:leading-[1.08]'>
                Monte sua <span className='text-accent'>fábrica</span>
              </h2>
              <p className='text-muted-foreground max-w-[44ch] text-sm leading-relaxed md:text-base'>
                Planeje sua linha de produção do zero: da escolha das máquinas
                ao layout fabril. Nossa equipe projeta junto com você.
              </p>
              <Link
                href='/montar-fabrica'
                className='group mt-1 inline-flex w-full items-center justify-center gap-2.5 rounded-xs bg-white px-5 py-3 text-[0.95rem] font-semibold whitespace-nowrap text-slate-900 transition-colors hover:bg-[#e6ecf7] focus-visible:ring-1 focus-visible:ring-accent focus-visible:outline-none md:w-auto'>
                Começar meu projeto
                <ArrowRight className='size-4.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none' />
              </Link>
            </div>
            <div className='h-44 border-t border-dashed border-[rgba(148,178,235,0.3)] px-6 py-4 md:h-60 md:border-t-0 md:border-l md:px-7 md:py-5'>
              <Image
                src={linhaIsometrica}
                alt=''
                sizes='(max-width: 768px) 100vw, 560px'
                className='size-full object-contain'
              />
            </div>
          </div>

          <ol className='grid grid-cols-2 border-t border-dashed border-[rgba(148,178,235,0.3)] md:grid-cols-4'>
            {ETAPAS.map(({ nome, detalhe, desenho }, i) => (
              <li
                key={nome}
                className={cn(
                  'grid items-start gap-2 border-dashed border-[rgba(148,178,235,0.3)] p-4 md:grid-cols-[5.25rem_1fr] md:items-center md:gap-3.5 md:px-[1.1rem]',
                  i % 2 === 1 && 'border-l',
                  i >= 2 && 'border-t md:border-t-0',
                  i > 0 && 'md:border-l'
                )}>
                <Image
                  src={desenho}
                  alt=''
                  sizes='84px'
                  className='size-[4.5rem] object-contain md:size-[5.25rem]'
                />
                <div>
                  <span className='block font-mono text-[0.95rem] leading-none font-semibold text-accent'>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className='mt-1.5 text-sm font-semibold text-white md:text-base md:leading-snug'>
                    {nome}
                  </h3>
                  <p className='text-muted-foreground text-[0.85rem] leading-normal'>
                    {detalhe}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </BlurFade>
    </section>
  );
}
