import type { CatalogRequestData } from '@/lib/schemas/catalog-request';
import type { ContactFormData } from '@/lib/schemas/contact-form';
import type { MontarMaquinaFormData } from '@/lib/schemas/montar-maquina-form';
import type { MonteFabricaFormData } from '@/lib/schemas/monte-fabrica-form';
import type { SpecificationFormData } from '@/lib/schemas/specification-form';

type DadosPorRota = {
  '/api/contact': ContactFormData;
  '/api/download-catalog': CatalogRequestData;
  '/api/montar-maquina': MontarMaquinaFormData;
  '/api/monte-fabrica': MonteFabricaFormData;
  '/api/specifications': SpecificationFormData;
};

/**
 * Envia um formulário do site e devolve o código da Indicação, ou null. O erro
 * sai com a mensagem pronta para o visitante, nunca a do navegador.
 */
export async function enviarFormulario<Rota extends keyof DadosPorRota>(
  rota: Rota,
  dados: DadosPorRota[Rota]
) {
  let resposta: Response;

  try {
    resposta = await fetch(rota, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });
  } catch {
    throw new Error(
      'Sem conexão com o servidor. Confira a internet e tente de novo.'
    );
  }

  const corpo: {
    message?: string;
    indicacao?: { codigo: string } | null;
  } | null = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    throw new Error(
      corpo?.message ??
        'Não foi possível enviar. Tente de novo em alguns instantes.'
    );
  }

  return corpo?.indicacao?.codigo ?? null;
}
