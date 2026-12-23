import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import ContactForm from './ContactForm';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/image', () => ({ default: 'img' }));

vi.mock('@/lib/analytics/indicacao', () => ({
  registrarLeadIndicacao: vi.fn()
}));

const CURITIBA = {
  logradouro: 'Rua XV de Novembro',
  bairro: 'Centro',
  localidade: 'Curitiba',
  uf: 'PR'
};

const LATENCIA_MS = 10;
const ATRASO_MS = 400;

const esperar = (ms: number) =>
  new Promise<void>((pronto) => {
    setTimeout(pronto, ms);
  });

async function digitarContato(
  consultarCep: (url: string) => Promise<Response>
) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => {
      await esperar(LATENCIA_MS);

      return consultarCep(url);
    })
  );

  const user = userEvent.setup();

  render(<ContactForm />);
  await user.type(screen.getByLabelText('E-mail *'), 'teste@example.com');
  await user.type(screen.getByLabelText('Telefone *'), '4133334444');
  await user.type(screen.getByLabelText('CEP *'), '80010000');

  return user;
}

const esperarBuscaDoCep = () =>
  waitFor(() => {
    expect(screen.getByRole('button', { name: 'Continuar' })).toBeEnabled();
  });

async function chegarAoEndereco(
  consultarCep: (url: string) => Promise<Response>
) {
  const user = await digitarContato(consultarCep);

  await esperarBuscaDoCep();

  return user;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ContactForm', () => {
  it('com o CEP achado, o endereço vem pronto e travado', async () => {
    const user = await chegarAoEndereco(async () => Response.json(CURITIBA));

    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByLabelText('Cidade *')).toHaveValue('Curitiba');
    expect(screen.getByLabelText('Cidade *')).toBeDisabled();
    expect(screen.getByLabelText('Rua/Logradouro')).toBeDisabled();
  });

  it.each([
    ['não existe', async () => Response.json({ erro: 'true' })],
    ['não responde', () => Promise.reject(new TypeError('Failed to fetch'))]
  ])(
    'quando o CEP %s, dá para preencher o endereço à mão e seguir',
    async (_caso, consultarCep) => {
      const user = await chegarAoEndereco(consultarCep);

      expect(screen.getByLabelText('CEP *')).toHaveAccessibleDescription(
        /preencha o endereço à mão/
      );

      await user.click(screen.getByRole('button', { name: 'Continuar' }));
      await user.type(await screen.findByLabelText('Número *'), 'S/N');
      await user.type(screen.getByLabelText('Cidade *'), 'Curitiba');
      await user.type(screen.getByLabelText('Estado *'), 'PR');
      await user.click(screen.getByRole('button', { name: 'Continuar' }));

      expect(await screen.findByLabelText('Material *')).toBeEnabled();
    }
  );

  it('CEP único da cidade deixa a rua e o bairro abertos', async () => {
    const user = await chegarAoEndereco(async () =>
      Response.json({ ...CURITIBA, logradouro: '', bairro: '' })
    );

    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByLabelText('Rua/Logradouro')).toBeEnabled();
    expect(screen.getByLabelText('Bairro')).toBeEnabled();
    expect(screen.getByLabelText('Cidade *')).toBeDisabled();
  });

  it('trocar o CEP por um que falha não guarda o endereço do anterior', async () => {
    const user = await chegarAoEndereco(async (url) =>
      Response.json(url.includes('80010000') ? CURITIBA : { erro: 'true' })
    );

    await user.clear(screen.getByLabelText('CEP *'));
    await user.type(screen.getByLabelText('CEP *'), '80010999');
    await esperarBuscaDoCep();
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByLabelText('Cidade *')).toHaveValue('');
    expect(screen.getByLabelText('Cidade *')).toBeEnabled();
  });

  it('voltar à etapa do CEP não consulta de novo nem perde o endereço', async () => {
    const consultarCep = vi
      .fn<(url: string) => Promise<Response>>()
      .mockRejectedValue(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(Response.json(CURITIBA));

    const user = await chegarAoEndereco(consultarCep);

    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await screen.findByLabelText('Cidade *');
    await user.click(screen.getByRole('button', { name: 'Voltar' }));
    await screen.findByLabelText('CEP *');
    await act(() => esperar(LATENCIA_MS * 3));
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByLabelText('Cidade *')).toHaveValue('Curitiba');
    expect(consultarCep).toHaveBeenCalledTimes(1);
  });

  it('a resposta atrasada do CEP anterior não vale para o novo', async () => {
    const user = await digitarContato(async (url) => {
      if (!url.includes('80010000')) {
        return Response.json({ ...CURITIBA, localidade: 'Maringá' });
      }

      await esperar(ATRASO_MS);

      return Response.json(CURITIBA);
    });

    await user.clear(screen.getByLabelText('CEP *'));
    await user.type(screen.getByLabelText('CEP *'), '87013000');
    await esperarBuscaDoCep();
    await act(() => esperar(ATRASO_MS));
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByLabelText('Cidade *')).toHaveValue('Maringá');
  });

  it('Enter avança de etapa e o erro fica ligado ao campo', async () => {
    const user = userEvent.setup();

    render(<ContactForm />);
    await user.type(screen.getByLabelText('E-mail *'), 'sem-arroba{Enter}');

    const email = screen.getByLabelText('E-mail *');

    await waitFor(() => {
      expect(email).toBeInvalid();
    });
    expect(email).toHaveAccessibleDescription('E-mail inválido');
    expect(screen.getByLabelText('CEP *')).toHaveAccessibleDescription(
      'CEP é obrigatório'
    );
  });
});
