import Link from 'next/link';

import { categoriasCatalogo, maquinasCatalogo } from '@/lib/data/maquinas';
import { categoriasProdutoInfo } from '@/lib/data/maquinas/categorias-produto';

const milhar = new Intl.NumberFormat('pt-BR');

const classeCabecalho =
  'text-muted-foreground/70 px-4 py-3 text-left font-mono text-[13px] font-normal tracking-wider uppercase';

/**
 * Tabela estática das máquinas, renderizada no servidor: quem lê só o HTML
 * (buscador, assistente de IA) encontra embalagem, produto e capacidade de
 * todas elas numa página.
 */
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
        <div className='mt-5 overflow-x-auto border border-dashed border-[rgba(148,178,235,0.35)] bg-slate-900/60'>
          <table className='w-full min-w-[720px] border-collapse text-sm'>
            <thead>
              <tr className='border-b border-[rgba(148,178,235,0.25)]'>
                <th scope='col' className={classeCabecalho}>
                  Máquina
                </th>
                <th scope='col' className={classeCabecalho}>
                  Embalagem
                </th>
                <th scope='col' className={classeCabecalho}>
                  Produto
                </th>
                <th scope='col' className={`${classeCabecalho} text-right`}>
                  Capacidade
                </th>
              </tr>
            </thead>
            <tbody>
              {maquinasCatalogo.map((maquina) => (
                <tr
                  key={maquina.slug}
                  className='border-b border-[rgba(148,178,235,0.12)] last:border-0'>
                  <th scope='row' className='px-4 py-3 text-left font-normal'>
                    <Link
                      href={`/maquinas/${maquina.slug}`}
                      className='hover:text-accent focus-visible:text-accent font-semibold text-white transition-colors focus-visible:outline-none'>
                      {maquina.nomeCompleto}
                    </Link>
                  </th>
                  <td className='text-muted-foreground px-4 py-3'>
                    {maquina.embalagensCompativeis.join(', ')}
                  </td>
                  <td className='text-muted-foreground px-4 py-3'>
                    {maquina.aplicacoes.categorias
                      .map(
                        (categoria) => categoriasProdutoInfo[categoria].rotulo
                      )
                      .join(', ')}
                  </td>
                  <td className='px-4 py-3 text-right font-mono whitespace-nowrap text-white tabular-nums'>
                    {maquina.capacidadeMaxima
                      ? `até ${milhar.format(maquina.capacidadeMaxima)} un/h`
                      : 'sob projeto'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
