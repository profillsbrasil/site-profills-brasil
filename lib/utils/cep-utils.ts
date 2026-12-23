interface ViaCepResponse {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: string;
}

const PRAZO_MS = 8_000;

const SEGUIR = 'siga e preencha o endereço à mão.';

/**
 * Busca o endereço do CEP no ViaCEP. O erro sai com a mensagem pronta para o
 * visitante.
 */
export async function fetchAddressByCep(cep: string) {
  let data: ViaCepResponse;

  try {
    const response = await fetch(
      `https://viacep.com.br/ws/${cep.replace(/\D/g, '')}/json/`,
      { signal: AbortSignal.timeout(PRAZO_MS) }
    );

    data = await response.json();
  } catch {
    throw new Error(`A busca do CEP não respondeu. Se quiser, ${SEGUIR}`);
  }

  if (data.erro) {
    throw new Error(`CEP não encontrado. Confira o número ou ${SEGUIR}`);
  }

  return data;
}
