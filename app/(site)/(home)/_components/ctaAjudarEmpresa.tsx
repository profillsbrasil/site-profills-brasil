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

const argumentos = [
  {
    rotulo: 'Norma',
    titulo: 'Conformidade garantida',
    descricao:
      'Processo de envase higiênico, dentro dos padrões da Anvisa, sem contato do produto com micro-organismos.'
  },
  {
    rotulo: 'Tempo',
    titulo: 'Otimização de tempo',
    descricao:
      'Mais tempo para focar em outras áreas do negócio, como vendas e abertura de novos mercados.'
  },
  {
    rotulo: 'Volume',
    titulo: 'Automatização completa',
    descricao:
      'Automatiza o envase, reduz desperdício e aumenta o volume produzido.'
  }
];

export default function CtaAjudarEmpresa() {
  return (
    <section className='relative z-10 px-4 py-14 md:py-20'>
      <div className='mx-auto max-w-6xl'>
        <div className='mb-7 md:mb-9'>
          <h2 className='text-2xl font-extrabold tracking-tight text-balance text-white md:text-4xl md:leading-[1.1]'>
            Como podemos <span className='text-accent'>ajudar</span> sua
            empresa?
          </h2>
          <p className='text-muted-foreground mt-2.5 max-w-[52ch] text-sm md:text-base'>
            Automatizar o envase reduz custos, adequa a operação às normas e
            libera tempo para o resto do seu negócio.
          </p>
        </div>

        <ul className='border-y border-dashed border-[rgba(148,178,235,0.3)]'>
          {argumentos.map(({ rotulo, titulo, descricao }, index) => (
            <li
              key={titulo}
              className='border-dashed border-[rgba(148,178,235,0.22)] not-first:border-t'>
              <BlurFade delay={0.1 + index * 0.1} inView>
                <div className='grid gap-1.5 px-1 py-4 transition-colors duration-300 hover:bg-slate-900/60 md:grid-cols-[7rem_17rem_1fr] md:items-baseline md:gap-6 md:px-4 md:py-5'>
                  <span className='text-muted-foreground font-mono text-[0.68rem] tracking-wider uppercase'>
                    {rotulo}
                  </span>
                  <h3 className='text-base font-semibold text-white md:text-[1.05rem]'>
                    {titulo}
                  </h3>
                  <p className='text-muted-foreground text-sm leading-relaxed md:text-[0.95rem]'>
                    {descricao}
                  </p>
                </div>
              </BlurFade>
            </li>
          ))}
        </ul>

        <div className='mt-10 md:mt-12'>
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
                className='group bg-muted relative flex h-16 w-full items-center justify-center rounded-xs border border-dashed border-[rgba(148,178,235,0.25)] p-3 transition-colors duration-300 hover:border-accent/60 md:h-[4.5rem]'>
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
