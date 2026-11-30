import Link from 'next/link';

import type { MaquinaCatalogo } from '@/lib/data/maquinas';
import { categoriasProdutoInfo } from '@/lib/data/maquinas/categorias-produto';

const milhar = new Intl.NumberFormat('pt-BR');

const classeCabecalho =
  'text-muted-foreground/70 px-4 py-3 text-left font-mono text-[13px] font-normal tracking-wider uppercase';

/**
 * Tabela estática de máquinas, renderizada no servidor: quem lê só o HTML
 * (buscador, assistente de IA) encontra embalagem, produto e capacidade de
 * cada uma. Fica dentro de um bloco `tema-navy`.
 */
export function TabelaMaquinas({ maquinas }: { maquinas: MaquinaCatalogo[] }) {
  return (
    <div className='overflow-x-auto border border-dashed border-[rgba(148,178,235,0.35)] bg-slate-900/60'>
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
          {maquinas.map((maquina) => (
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
                  .map((categoria) => categoriasProdutoInfo[categoria].rotulo)
                  .join(', ') || '–'}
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
  );
}
