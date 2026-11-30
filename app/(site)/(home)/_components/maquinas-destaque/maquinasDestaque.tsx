import Link from 'next/link';

import CardGridSket from './cardsGridMaquinas';
import { ArrowRight } from 'lucide-react';

export default function MaquinasDestaque() {
  return (
    <div className='mx-auto flex w-full flex-col items-center justify-center gap-6 px-4 py-14 md:gap-7 md:py-20'>
      <div className='flex w-full max-w-6xl flex-col gap-5 md:flex-row md:items-end md:justify-between'>
        <div>
          <h2 className='text-2xl font-extrabold tracking-tight text-balance text-white md:text-4xl md:leading-[1.1]'>
            Máquinas em <span className='text-accent'>destaque</span>
          </h2>
          <p className='text-muted-foreground mt-2.5 text-sm md:text-base'>
            Conheça algumas das nossas linhas de máquinas em destaque
          </p>
        </div>
        <Link
          href='/maquinas'
          className='group inline-flex items-center justify-center gap-2.5 rounded-xs bg-white px-5 py-3 text-[0.95rem] font-semibold whitespace-nowrap text-slate-900 transition-colors hover:bg-[#e6ecf7] focus-visible:ring-1 focus-visible:ring-accent focus-visible:outline-none'>
          Ver catálogo completo
          <ArrowRight className='size-4.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none' />
        </Link>
      </div>
      <CardGridSket />
    </div>
  );
}
