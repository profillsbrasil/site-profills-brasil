import Image from 'next/image';
import Link from 'next/link';

import { BlurFade } from '@/components/ui/blur-fade';
import linhaIsometrica from '@/lib/images/home/linha-isometrica.webp';
import { cn } from '@/lib/utils';

import { ArrowRight } from 'lucide-react';

const ETAPAS = [
  { nome: 'Consultoria técnica', detalhe: 'especializada' },
  { nome: 'Projeto personalizado', detalhe: 'para sua necessidade' },
  { nome: 'Fabricação', detalhe: 'de máquinas sob medida' },
  { nome: 'Instalação', detalhe: 'e treinamento completo' }
];

const SEGUNDOS_POR_ETAPA = 3.2;

export default function CtaMonteSuaFabrica() {
  return (
    <section className='relative z-10 px-4 py-14 md:py-20'>
      <div className='mx-auto max-w-6xl'>
        <div className='grid items-center gap-8 md:grid-cols-[5fr_7fr] md:gap-12'>
          <BlurFade delay={0.1} inView>
            <div className='flex flex-col items-start gap-4'>
              <span className='text-muted-foreground font-mono text-[0.68rem] tracking-wider uppercase'>
                Projeto de fábrica
              </span>
              <h2 className='text-3xl font-extrabold tracking-tight text-balance text-white md:text-4xl md:leading-[1.08]'>
                Monte sua <span className='text-accent'>fábrica</span>
              </h2>
              <p className='text-muted-foreground max-w-[44ch] text-sm leading-relaxed md:text-base'>
                Planeje sua linha de produção do zero: da escolha das máquinas
                ao layout fabril. Nossa equipe projeta junto com você.
              </p>
              <Link
                href='/montar-fabrica'
                className='group mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-xs bg-white px-5 py-3 text-[0.95rem] font-semibold whitespace-nowrap text-slate-900 transition-colors hover:bg-[#e6ecf7] focus-visible:ring-1 focus-visible:ring-accent focus-visible:outline-none md:w-auto'>
                Começar meu projeto
                <ArrowRight className='size-4.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none' />
              </Link>
            </div>
          </BlurFade>

          <BlurFade delay={0.2} inView>
            <div className='relative rounded-t-xs border border-dashed border-[rgba(148,178,235,0.3)] p-4 transition-colors duration-300 hover:border-[rgba(148,178,235,0.55)] md:p-6'>
              <span
                aria-hidden
                className='absolute -top-px -left-px z-10 size-2 border-t border-l border-accent'
              />
              <span
                aria-hidden
                className='absolute -right-px -bottom-px z-10 size-2 border-r border-b border-accent'
              />
              <Image
                src={linhaIsometrica}
                alt=''
                sizes='(max-width: 768px) 100vw, 640px'
                className='h-auto w-full'
              />
            </div>
            <div className='rounded-b-xs border border-t-0 border-dashed border-[rgba(148,178,235,0.22)] bg-slate-900/60 px-3 py-2'>
              <span className='text-muted-foreground font-mono text-[0.68rem] tracking-wider uppercase'>
                Linha de envase em isométrica · cotas ilustrativas
              </span>
            </div>
          </BlurFade>
        </div>

        <ol className='mt-10 grid grid-cols-2 border-y border-dashed border-[rgba(148,178,235,0.3)] md:mt-12 md:grid-cols-4'>
          {ETAPAS.map(({ nome, detalhe }, i) => (
            <li
              key={nome}
              style={{ animationDelay: `${i * SEGUNDOS_POR_ETAPA}s` }}
              className={cn(
                'relative animate-[etapa-fundo_12.8s_linear_infinite] border-dashed border-[rgba(148,178,235,0.3)] px-4 py-4 transition-colors duration-300 hover:bg-slate-900/60 motion-reduce:animate-none md:px-5',
                i % 2 === 1 && 'border-l',
                i >= 2 && 'border-t md:border-t-0',
                i > 0 && 'md:border-l'
              )}>
              <span
                aria-hidden
                style={{ animationDelay: `${i * SEGUNDOS_POR_ETAPA}s` }}
                className='absolute -top-px left-0 h-px w-full origin-left scale-x-0 animate-[etapa-linha_12.8s_linear_infinite] bg-accent motion-reduce:hidden'
              />
              <span className='font-mono text-[0.68rem] tracking-wider text-accent'>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className='mt-1 text-sm font-semibold text-white md:text-base'>
                {nome}
              </h3>
              <p className='text-muted-foreground text-[0.85rem] leading-normal'>
                {detalhe}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
