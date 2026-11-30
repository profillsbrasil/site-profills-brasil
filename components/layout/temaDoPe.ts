import { rotaClassificada, temaDoTopo } from '@/components/layout/temaDoTopo';

const ROTAS_DE_TOPO_NAVY_E_PE_CLARO = [
  '/download',
  '/servicos-personalizados'
] as const;

/** Cor do fundo que fica logo acima do footer; fora das exceções conferidas no navegador, é a mesma do topo. */
export function temaDoPe(pathname: string) {
  const rota = rotaClassificada(pathname);

  return ROTAS_DE_TOPO_NAVY_E_PE_CLARO.some((r) => r === rota)
    ? 'claro'
    : temaDoTopo(pathname);
}
