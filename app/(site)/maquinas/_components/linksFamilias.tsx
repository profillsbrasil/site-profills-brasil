import Link from 'next/link';

import { familiasEmbalagem } from '@/lib/data/maquinas/familias';

/** Links para as páginas de família; `atual` marca a que está aberta. */
export function LinksFamilias({ atual }: { atual?: string }) {
  return (
    <ul className='flex flex-wrap gap-2'>
      {familiasEmbalagem.map((familia) => (
        <li key={familia.slug}>
          <Link
            href={`/maquinas/embalagem/${familia.slug}`}
            aria-current={familia.slug === atual ? 'page' : undefined}
            className='hover:border-accent focus-visible:border-accent aria-[current=page]:border-accent inline-flex rounded-xs border border-dashed border-[rgba(148,178,235,0.3)] bg-slate-900/60 px-3 py-1.5 text-sm text-[#b6c5e2] transition-colors hover:border-solid hover:text-white focus-visible:border-solid focus-visible:text-white focus-visible:outline-none aria-[current=page]:border-solid aria-[current=page]:text-white'>
            {familia.titulo}
          </Link>
        </li>
      ))}
    </ul>
  );
}
