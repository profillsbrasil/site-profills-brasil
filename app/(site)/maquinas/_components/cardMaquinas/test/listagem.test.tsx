import { maquinasCatalogo } from '@/lib/data/maquinas';
import { act, fireEvent, render, screen, within } from '@testing-library/react';

import Maquinas from '../../../page';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/maquinas'
}));

vi.mock('next/image', () => ({
  default: 'img'
}));

const LINKS_DOS_CARDS = 'a[href^="/maquinas/"]:not(#comparativo a)';

describe('listagem de máquinas no registry', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('os cards da abertura não são remontados quando ninguém filtrou', () => {
    vi.useFakeTimers();

    const { container } = render(<Maquinas />);

    const conteudoDosCards = () =>
      Array.from(
        container.querySelectorAll(LINKS_DOS_CARDS),
        (link) => link.firstElementChild
      );

    const naAbertura = conteudoDosCards();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    const depois = conteudoDosCards();

    expect(depois.every((card, i) => card === naAbertura[i])).toBe(true);
  });

  it('renderiza um card por máquina do registry em "Todas"', () => {
    const { container } = render(<Maquinas />);
    const links = container.querySelectorAll(LINKS_DOS_CARDS);
    expect(links.length).toBe(maquinasCatalogo.length);
  });

  it('filtro por categoria "Stand-up pouch" mostra só as máquinas dessa categoria', () => {
    const { container } = render(<Maquinas />);

    const [botao] = screen.getAllByRole('button', {
      name: /^Stand-up pouch/
    });

    fireEvent.click(botao);

    const esperado = maquinasCatalogo.filter(
      (m) => m.categoria === 'Stand-up pouch'
    );

    const links = container.querySelectorAll(LINKS_DOS_CARDS);
    expect(links.length).toBe(esperado.length);

    for (const m of esperado) {
      expect(
        container.querySelector(`a[href="/maquinas/${m.slug}"]`)
      ).not.toBeNull();
    }
  });

  it('card de máquina de engenharia (sem imagens) renderiza sem <img> e sem quebrar', () => {
    const semImagem = maquinasCatalogo.find((m) => !m.imagens);
    expect(semImagem).toBeDefined();

    const { container } = render(<Maquinas />);

    const link = container.querySelector(
      `a[href="/maquinas/${semImagem!.slug}"]`
    );

    expect(link).toBeInstanceOf(HTMLElement);

    if (!(link instanceof HTMLElement)) return;
    expect(within(link).queryAllByText(semImagem!.nome).length).toBeGreaterThan(
      0
    );
    expect(link.querySelectorAll('img').length).toBe(0);
  });

  it('busca por texto filtra por nome ignorando acento e caixa', () => {
    const { container } = render(<Maquinas />);

    const [campo] = screen.getAllByRole('textbox', {
      name: 'Buscar máquina'
    });

    fireEvent.change(campo, { target: { value: 'POUCH' } });

    const esperado = maquinasCatalogo.filter((m) =>
      `${m.nome} ${m.nomeCompleto}`.toLowerCase().includes('pouch')
    );

    expect(esperado.length).toBeGreaterThan(0);
    const links = container.querySelectorAll(LINKS_DOS_CARDS);
    expect(links.length).toBe(esperado.length);
  });

  it('cada card linka para /maquinas/<slug>', () => {
    const { container } = render(<Maquinas />);

    for (const m of maquinasCatalogo) {
      expect(
        container.querySelector(`a[href="/maquinas/${m.slug}"]`)
      ).not.toBeNull();
    }
  });
});
