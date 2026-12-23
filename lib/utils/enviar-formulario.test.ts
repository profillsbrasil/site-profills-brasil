import { enviarFormulario } from './enviar-formulario';
import { afterEach, describe, expect, it, vi } from 'vitest';

const dados = {
  name: 'Teste Unitário',
  document: '52998224725',
  phone: '(41) 3333-4444',
  email: 'teste@example.com'
};

const responder = (resposta: () => Promise<Response>) =>
  vi.stubGlobal('fetch', vi.fn(resposta));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('enviarFormulario', () => {
  it('manda o JSON e devolve o código da indicação', async () => {
    responder(async () =>
      Response.json({ success: true, indicacao: { codigo: 'MARIA-10' } })
    );

    await expect(
      enviarFormulario('/api/download-catalog', dados)
    ).resolves.toBe('MARIA-10');
    expect(fetch).toHaveBeenCalledWith(
      '/api/download-catalog',
      expect.objectContaining({ method: 'POST', body: JSON.stringify(dados) })
    );
  });

  it('sem indicação devolve null', async () => {
    responder(async () => Response.json({ success: true, indicacao: null }));

    await expect(
      enviarFormulario('/api/download-catalog', dados)
    ).resolves.toBeNull();
  });

  it('sem conexão, o motivo sai em português', async () => {
    responder(() => Promise.reject(new TypeError('Failed to fetch')));

    await expect(
      enviarFormulario('/api/download-catalog', dados)
    ).rejects.toThrow('Sem conexão com o servidor');
  });

  it('usa a mensagem da rota quando ela recusa', async () => {
    responder(async () =>
      Response.json({ message: 'Dados inválidos' }, { status: 400 })
    );

    await expect(
      enviarFormulario('/api/download-catalog', dados)
    ).rejects.toThrow('Dados inválidos');
  });

  it('página de erro do proxy não vira texto técnico', async () => {
    responder(async () => new Response('<html>502</html>', { status: 502 }));

    await expect(
      enviarFormulario('/api/download-catalog', dados)
    ).rejects.toThrow('Não foi possível enviar');
  });
});
