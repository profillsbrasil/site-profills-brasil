import Image from 'next/image';

import { BlurFade } from '@/components/ui/blur-fade';
import logoAutonics from '@/lib/images/fornecedores/Autonics.png';
import logoFesto from '@/lib/images/fornecedores/Festo.png';
import logoHiwin from '@/lib/images/fornecedores/Hiwin.png';
import logoNetzsch from '@/lib/images/fornecedores/Netzsch.png';
import logoOmron from '@/lib/images/fornecedores/Omron.png';
import logoPanasonic from '@/lib/images/fornecedores/Panasonic.png';
import logoSewEurodrive from '@/lib/images/fornecedores/SEWeurodrive.png';
import logoSmc from '@/lib/images/fornecedores/SMC.png';
import logoWeg from '@/lib/images/fornecedores/weg.png';
import estacaoEnvase from '@/lib/images/home/estacao-envase.webp';
import { cn } from '@/lib/utils';

const fornecedores = [
  {
    logo: logoAutonics,
    alt: 'Autonics'
  },

  {
    logo: logoFesto,
    alt: 'Festo'
  },

  {
    logo: logoHiwin,
    alt: 'Hiwin'
  },
  {
    logo: logoNetzsch,
    alt: 'Netzsch'
  },
  {
    logo: logoOmron,
    alt: 'Omron'
  },
  {
    logo: logoPanasonic,
    alt: 'Panasonic'
  },
  {
    logo: logoSewEurodrive,
    alt: 'Sew Eurodrive'
  },
  {
    logo: logoSmc,
    alt: 'SMC'
  },
  {
    logo: logoWeg,
    alt: 'Weg'
  }
];

const SEGUNDOS_POR_ARGUMENTO = 4;

const argumentos = [
  {
    titulo: 'Conformidade garantida',
    descricao:
      'Processo de envase higiênico, dentro dos padrões da Anvisa, sem contato do produto com micro-organismos.',
    balao: { left: '30.9%', top: '24%' },
    realce:
      'group-has-[[data-argumento=a]:hover]/ajudar:animate-none group-has-[[data-argumento=a]:hover]/ajudar:opacity-100',
    chave: 'a'
  },
  {
    titulo: 'Otimização de tempo',
    descricao:
      'Mais tempo para focar em outras áreas do negócio, como vendas e abertura de novos mercados.',
    balao: { left: '16%', top: '34.9%' },
    realce:
      'group-has-[[data-argumento=b]:hover]/ajudar:animate-none group-has-[[data-argumento=b]:hover]/ajudar:opacity-100',
    chave: 'b'
  },
  {
    titulo: 'Automatização completa',
    descricao:
      'Automatiza o envase, reduz desperdício e aumenta o volume produzido.',
    balao: { left: '86.2%', top: '50%' },
    realce:
      'group-has-[[data-argumento=c]:hover]/ajudar:animate-none group-has-[[data-argumento=c]:hover]/ajudar:opacity-100',
    chave: 'c'
  }
];

function Marca({
  numero,
  ordem,
  realce,
  className
}: {
  numero: number;
  ordem: number;
  realce: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'relative grid size-7 flex-none place-items-center overflow-hidden rounded-xs border border-dashed border-[rgba(148,178,235,0.55)] bg-[oklch(0.2084_0.0417_266.3592)] font-mono text-xs font-semibold text-white',
        className
      )}>
      <span
        aria-hidden
        style={{ animationDelay: `${ordem * SEGUNDOS_POR_ARGUMENTO}s` }}
        className={cn(
          'absolute inset-0 animate-[argumento-ativo_12s_ease-in-out_infinite] bg-accent opacity-0 motion-reduce:animate-none',
          realce
        )}
      />
      <span className='relative'>{numero}</span>
    </span>
  );
}

export default function CtaAjudarEmpresa() {
  return (
    <section className='group/ajudar relative z-10 w-full px-4 py-14 md:py-20'>
      <div className='mx-auto max-w-6xl'>
        <div className='grid items-center gap-9 md:grid-cols-[6fr_5fr] md:gap-12'>
          <div className='md:order-2'>
            <h2 className='text-2xl font-extrabold tracking-tight text-balance text-white md:text-4xl md:leading-[1.1]'>
              Como podemos <span className='text-accent'>ajudar</span> sua
              empresa?
            </h2>
            <p className='text-muted-foreground mt-2.5 max-w-[46ch] text-sm md:text-base'>
              Automatizar o envase reduz custos, adequa a operação às normas e
              libera tempo para o resto do seu negócio.
            </p>

            <ul className='mt-7 border-y border-dashed border-[rgba(148,178,235,0.3)]'>
              {argumentos.map(({ titulo, descricao, realce, chave }, i) => (
                <li
                  key={titulo}
                  data-argumento={chave}
                  className='flex gap-4 border-dashed border-[rgba(148,178,235,0.22)] px-1 py-4 transition-colors duration-300 not-first:border-t hover:bg-slate-900/60 md:px-3 md:py-5'>
                  <Marca numero={i + 1} ordem={i} realce={realce} />
                  <div>
                    <h3 className='text-base leading-7 font-semibold text-white'>
                      {titulo}
                    </h3>
                    <p className='text-muted-foreground mt-1 text-sm leading-relaxed'>
                      {descricao}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <BlurFade delay={0.15} inView className='md:order-1'>
            <div className='relative rounded-t-xs border border-dashed border-[rgba(148,178,235,0.3)] p-4 md:p-6'>
              <span
                aria-hidden
                className='absolute -top-px -left-px z-10 size-2 border-t border-l border-accent'
              />
              <span
                aria-hidden
                className='absolute -right-px -bottom-px z-10 size-2 border-r border-b border-accent'
              />
              <div className='relative'>
                <Image
                  src={estacaoEnvase}
                  alt=''
                  sizes='(max-width: 768px) 100vw, 600px'
                  className='h-auto w-full'
                />
                {argumentos.map(({ titulo, balao, realce }, i) => (
                  <span
                    key={titulo}
                    aria-hidden
                    style={balao}
                    className='absolute -translate-x-1/2 -translate-y-1/2'>
                    <Marca numero={i + 1} ordem={i} realce={realce} />
                  </span>
                ))}
              </div>
            </div>
            <div className='rounded-b-xs border border-t-0 border-dashed border-[rgba(148,178,235,0.22)] bg-slate-900/60 px-3 py-2'>
              <span className='text-muted-foreground font-mono text-[0.68rem] tracking-wider uppercase'>
                Estação de envase · cotas ilustrativas
              </span>
            </div>
          </BlurFade>
        </div>

        <div className='mt-12 md:mt-16'>
          <div className='mb-4 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6'>
            <h3 className='text-lg font-semibold text-white md:text-xl'>
              As melhores marcas do mercado
            </h3>
            <p className='text-muted-foreground text-sm md:text-base'>
              A qualidade começa na escolha dos melhores componentes
            </p>
          </div>
          <div className='grid grid-cols-3 gap-3 md:grid-cols-9'>
            {fornecedores.map((fornecedor, i) => (
              <div
                key={fornecedor.alt}
                className='group bg-card relative flex h-16 w-full items-center justify-center rounded-xs border border-dashed border-[rgba(148,178,235,0.25)] p-3 transition-colors duration-300 hover:border-accent/60 md:h-[4.5rem]'>
                <span
                  aria-hidden
                  style={{ animationDelay: `${i * 2}s` }}
                  className='pointer-events-none absolute -inset-px animate-[marca-borda-ativa_18s_linear_infinite] rounded-xs border border-accent opacity-0 motion-reduce:hidden'
                />
                <Image
                  src={fornecedor.logo}
                  alt={fornecedor.alt}
                  sizes='(max-width: 768px) 25vw, 12vw'
                  style={{ animationDelay: `${i * 2}s` }}
                  className='h-full w-full animate-[marca-logo-ativa_18s_linear_infinite] object-contain opacity-65 brightness-0 invert transition-opacity duration-300 group-hover:opacity-100 motion-reduce:animate-none'
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
