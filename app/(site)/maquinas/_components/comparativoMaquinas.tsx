import { categoriasCatalogo, maquinasCatalogo } from '@/lib/data/maquinas';

import { LinksFamilias } from './linksFamilias';
import { TabelaMaquinas } from './tabelaMaquinas';

/** Fecha /maquinas com o catálogo inteiro em texto e os links das famílias. */
export function ComparativoMaquinas() {
  return (
    <section
      id='comparativo'
      className='tema-navy bg-background text-foreground relative w-full scroll-mt-28 px-4 pt-6 pb-16 md:px-6'>
      <div className='mx-auto w-full max-w-7xl'>
        <h2 className='text-xl font-bold text-white md:text-2xl'>
          Comparativo das máquinas Profills
        </h2>
        <p className='text-muted-foreground mt-2 max-w-3xl text-base text-pretty'>
          A Profills fabrica {maquinasCatalogo.length} máquinas de envase e
          embalagem em {categoriasCatalogo.length} categorias, para líquidos,
          pastosos, pós, grãos e sólidos. A tabela reúne a embalagem, o tipo de
          produto e a capacidade máxima de cada uma, conforme o catálogo 2026.
        </p>
        <div className='mt-5'>
          <LinksFamilias />
        </div>
        <div className='mt-5'>
          <TabelaMaquinas maquinas={maquinasCatalogo} />
        </div>
      </div>
    </section>
  );
}
