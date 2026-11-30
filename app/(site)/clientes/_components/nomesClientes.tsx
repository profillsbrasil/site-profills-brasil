import { listaClientes } from '@/lib/data/listaClientes';

const nomes = listaClientes
  .filter((cliente) => cliente.slug !== 'cliente')
  .map((cliente) => cliente.name)
  .toSorted((a, b) => a.localeCompare(b, 'pt-BR'));

/**
 * Nomes dos clientes em texto, renderizados no servidor. A grade de logos
 * carrega aos poucos no navegador e só traz o nome no `alt`.
 */
export function NomesClientes() {
  return (
    <section className='relative z-10 mx-auto w-full max-w-7xl px-4 pt-6 md:px-6'>
      <h2 className='text-foreground text-xl font-bold md:text-2xl'>
        Empresas que operam máquinas Profills
      </h2>
      <p className='text-muted-foreground mt-2 max-w-2xl text-sm md:text-base'>
        {nomes.length} das empresas atendidas, em ordem alfabética.
      </p>
      <ul className='text-foreground mt-5 columns-2 gap-x-8 text-sm sm:columns-3 lg:columns-5'>
        {nomes.map((nome) => (
          <li key={nome} className='break-inside-avoid py-1'>
            {nome}
          </li>
        ))}
      </ul>
    </section>
  );
}
