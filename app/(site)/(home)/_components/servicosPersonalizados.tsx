import Image from 'next/image';
import Link from 'next/link';

import fotoDobra from '@/lib/images/extras/servicos/dobra.webp';
import fotoLaser from '@/lib/images/extras/servicos/laser.webp';
import fotoSolda from '@/lib/images/extras/servicos/solda.webp';
import fotoUsinagem from '@/lib/images/extras/servicos/usinagem.webp';

import { ArrowRight } from 'lucide-react';

const HREF = '/servicos-personalizados';

const PROCESSOS = [
  {
    nome: 'Corte a laser',
    descricao: 'Chapas de inox cortadas no desenho da sua peça.',
    foto: fotoLaser,
    alt: 'Corte a laser em chapa de inox'
  },
  {
    nome: 'Dobra e corte CNC',
    descricao: 'Dobras repetíveis em chapa, do protótipo ao lote.',
    foto: fotoDobra,
    alt: 'Dobra CNC de chapa'
  },
  {
    nome: 'Usinagem CNC',
    descricao: 'Peças torneadas e fresadas na medida do projeto.',
    foto: fotoUsinagem,
    alt: 'Usinagem CNC de peça'
  },
  {
    nome: 'Soldagem',
    descricao: 'Solda em inox com acabamento para uso industrial.',
    foto: fotoSolda,
    alt: 'Soldagem TIG'
  }
];

export default function ServicosPersonalizados() {
  return (
    <div className='mx-auto w-full max-w-6xl px-4 pt-12 pb-14 md:pt-16 md:pb-18'>
      <div className='mb-6 flex flex-col gap-5 md:mb-7 md:flex-row md:items-end md:justify-between'>
        <div>
          <h2 className='text-2xl font-extrabold tracking-tight text-balance text-white md:text-4xl md:leading-[1.1]'>
            Serviços em inox <span className='text-accent'>sob medida</span>
          </h2>
          <p className='text-muted-foreground mt-2.5 max-w-[52ch] text-sm md:text-base'>
            Além das máquinas envasadoras, a Profills fabrica peças e projetos
            especiais em aço inox.
          </p>
        </div>
        <Link
          href={HREF}
          className='group inline-flex items-center justify-center gap-2.5 rounded-xs bg-white px-5 py-3 text-[0.95rem] font-semibold whitespace-nowrap text-slate-900 transition-colors hover:bg-[#e6ecf7] focus-visible:ring-1 focus-visible:ring-accent focus-visible:outline-none'>
          Solicitar orçamento
          <ArrowRight className='size-4.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none' />
        </Link>
      </div>

      <ul className='grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4'>
        {PROCESSOS.map(({ nome, descricao, foto, alt }) => (
          <li key={nome} className='flex'>
            <Link
              href={HREF}
              className='group relative flex w-full flex-col rounded-xs border border-dashed border-[rgba(148,178,235,0.3)] bg-slate-900/60 transition-colors duration-200 hover:border-solid hover:border-accent hover:bg-slate-900/85 focus-visible:border-solid focus-visible:border-accent focus-visible:outline-none'>
              <span
                aria-hidden
                className='absolute -top-px -left-px z-10 size-2 border-t border-l border-accent'
              />
              <span
                aria-hidden
                className='absolute -right-px -bottom-px z-10 size-2 border-r border-b border-accent'
              />
              <Image
                src={foto}
                alt={alt}
                sizes='(max-width: 1024px) 50vw, 280px'
                className='aspect-4/3 w-full rounded-t-xs border-b border-dashed border-[rgba(148,178,235,0.3)] object-cover'
              />
              <div className='flex flex-1 flex-col gap-1 p-3.5 md:p-4'>
                <h3 className='flex items-center justify-between gap-2 text-sm font-semibold text-white md:text-base'>
                  {nome}
                  <ArrowRight className='size-4 shrink-0 text-[#b6c5e2]/70 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-accent motion-reduce:transition-none' />
                </h3>
                <p className='text-muted-foreground hidden text-[0.85rem] leading-normal md:block'>
                  {descricao}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
