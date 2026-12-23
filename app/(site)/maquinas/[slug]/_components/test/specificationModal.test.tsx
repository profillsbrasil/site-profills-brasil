import { registrarLeadIndicacao } from '@/lib/analytics/indicacao';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import SpecificationModal from '../specificationModal';
import { Toaster } from 'sonner';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/analytics/indicacao', () => ({
  registrarLeadIndicacao: vi.fn()
}));

async function abrirModal(user: ReturnType<typeof userEvent.setup>) {
  await user.click(
    screen.getByRole('button', {
      name: /Solicitar proposta técnica e comercial/i
    })
  );
  await act(() => import('../specificationForm'));
}

async function enviarFormulario(telefone = '11999998888') {
  const user = userEvent.setup();
  render(
    <SpecificationModal
      maquinaSlug='linha-producao-completa-envase'
      maquinaNome='Linha de Produção Ponta a Ponta'
    />
  );

  await abrirModal(user);

  await user.type(
    await screen.findByLabelText(/Nome Completo/i),
    'Fulano Teste'
  );
  await user.type(screen.getByLabelText(/E-mail/i), 'fulano@example.com');
  await user.type(screen.getByLabelText(/Telefone/i), telefone);

  await user.click(screen.getByRole('button', { name: /Enviar solicitação/i }));
}

describe('SpecificationModal', () => {
  beforeEach(() => {
    vi.mocked(registrarLeadIndicacao).mockClear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('reserva o espaço do formulário e foca o primeiro campo quando ele monta', async () => {
    const user = userEvent.setup();
    render(
      <SpecificationModal
        maquinaSlug='linha-producao-completa-envase'
        maquinaNome='Linha de Produção Ponta a Ponta'
      />
    );

    await user.click(
      screen.getByRole('button', {
        name: /Solicitar proposta técnica e comercial/i
      })
    );

    expect(
      screen.getByRole('dialog').querySelector('[aria-busy="true"]')
    ).not.toBeNull();
    await act(() => import('../specificationForm'));
    const nome = await screen.findByLabelText(/Nome Completo/i);
    await waitFor(() => {
      expect(nome).toHaveFocus();
    });
    expect(screen.getByRole('dialog').querySelector('[aria-busy]')).toBeNull();
  });

  it('envia o payload com maquinaSlug para máquina sem legacyId', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(Response.json({ success: true }));

    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(
      <SpecificationModal
        maquinaSlug='linha-producao-completa-envase'
        maquinaNome='Linha de Produção Ponta a Ponta'
      />
    );

    await abrirModal(user);

    await user.type(
      await screen.findByLabelText(/Nome Completo/i),
      'Fulano Teste'
    );
    await user.type(screen.getByLabelText(/E-mail/i), 'fulano@example.com');
    await user.type(screen.getByLabelText(/Telefone/i), '11999998888');

    await user.click(
      screen.getByRole('button', { name: /Enviar solicitação/i })
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    const [, options] = fetchMock.mock.calls[0];
    const body = JSON.parse(await new Response(options?.body).text());
    expect(body).toMatchObject({
      maquinaSlug: 'linha-producao-completa-envase',
      maquinaNome: 'Linha de Produção Ponta a Ponta'
    });
  });

  it('aceita telefone fixo e, sem conexão, mantém o que foi digitado', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockRejectedValue(new TypeError('Failed to fetch'));

    vi.stubGlobal('fetch', fetchMock);

    render(<Toaster />);
    await enviarFormulario('4133334444');

    expect(
      await screen.findByText(/^Sem conexão com o servidor/)
    ).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText(/Telefone/i)).toHaveValue('(41) 3333-4444');
    expect(registrarLeadIndicacao).not.toHaveBeenCalled();
  });

  it('registra o lead com o código devolvido pela rota', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          success: true,
          indicacao: { codigo: 'MARIA-10' }
        })
      })
    );

    await enviarFormulario();

    await waitFor(() => {
      expect(registrarLeadIndicacao).toHaveBeenCalledWith(
        'especificacoes',
        'MARIA-10'
      );
    });
  });

  it('mantém o que foi digitado ao fechar e reabrir o modal', async () => {
    const user = userEvent.setup();
    render(
      <SpecificationModal
        maquinaSlug='linha-producao-completa-envase'
        maquinaNome='Linha de Produção Ponta a Ponta'
      />
    );

    const abrir = screen.getByRole('button', {
      name: /Solicitar proposta técnica e comercial/i
    });

    await abrirModal(user);
    await user.type(
      await screen.findByLabelText(/Nome Completo/i),
      'Fulano Teste'
    );
    await user.click(screen.getByRole('button', { name: /Cancelar/i }));
    await waitFor(() => {
      expect(screen.queryByLabelText(/Nome Completo/i)).toBeNull();
    });

    await user.click(abrir);
    expect(await screen.findByLabelText(/Nome Completo/i)).toHaveValue(
      'Fulano Teste'
    );
  });

  it('mostra erro de validação sem chamar a rota', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(
      <SpecificationModal
        maquinaSlug='linha-producao-completa-envase'
        maquinaNome='Linha de Produção Ponta a Ponta'
      />
    );

    await abrirModal(user);
    await screen.findByLabelText(/Nome Completo/i);
    await user.click(
      screen.getByRole('button', { name: /Enviar solicitação/i })
    );

    expect(
      await screen.findAllByText(/./, { selector: 'p.text-red-600' })
    ).not.toHaveLength(0);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('não registra lead quando a rota responde 500', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ success: false })
    });

    vi.stubGlobal('fetch', fetchMock);

    await enviarFormulario();

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    expect(registrarLeadIndicacao).not.toHaveBeenCalled();
  });
});
