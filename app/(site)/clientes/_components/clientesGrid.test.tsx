import { listaClientes } from '@/lib/data/listaClientes';
import { act, render, screen } from '@testing-library/react';

import ClientesGrid from './clientesGrid';
import { afterEach, expect, it, vi } from 'vitest';

vi.mock('next/image', () => ({ default: 'img' }));

let avisar: IntersectionObserverCallback = () => {};

function sentinelaEm(top: number, isIntersecting: boolean) {
  act(() => {
    avisar(
      [
        {
          isIntersecting,
          boundingClientRect: { top } as DOMRectReadOnly
        } as IntersectionObserverEntry
      ],
      {} as IntersectionObserver
    );
  });
}

function vigiarSentinela() {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: IntersectionObserverCallback) {
        avisar = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
}

const logos = () => screen.getAllByRole('img').length;

const reservas = (container: HTMLElement) =>
  container.querySelectorAll('[data-reserva]').length;

afterEach(() => {
  vi.unstubAllGlobals();
});

it('a grade nasce com uma célula por cliente, para a página não crescer ao rolar', () => {
  const { container } = render(<ClientesGrid />);

  expect(logos()).toBeLessThan(listaClientes.length);
  expect(logos() + reservas(container)).toBe(listaClientes.length);
});

it.each([
  ['a reserva entra na tela', 500, true],
  ['a pessoa pula para o fim da página', -900, false]
])('carrega mais logos quando %s', (_, top, naTela) => {
  vigiarSentinela();

  const { container } = render(<ClientesGrid />);
  const naAbertura = logos();

  sentinelaEm(top, naTela);

  expect(logos()).toBeGreaterThan(naAbertura);
  expect(logos() + reservas(container)).toBe(listaClientes.length);
});
