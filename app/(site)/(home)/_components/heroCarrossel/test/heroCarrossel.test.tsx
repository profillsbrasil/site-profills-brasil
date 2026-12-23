import type { ReactNode } from 'react';

import { act, fireEvent, render, screen } from '@testing-library/react';

import HeroCarrossel from '../heroCarrossel';
import { AUTOPLAY_MS } from '../slideData';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const reducedMotionMock = vi.fn(() => false);

vi.mock('motion/react', () => ({
  AnimatePresence: ({ children }: { children: ReactNode }) => <>{children}</>
}));

vi.mock('@/lib/utils/useMovimentoReduzido', () => ({
  useMovimentoReduzido: () => reducedMotionMock()
}));

vi.mock('next/image', () => ({
  default: ({
    alt,
    className,
    style
  }: {
    alt: string;
    className?: string;
    style?: React.CSSProperties;
  }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} className={className} style={style} />
  )
}));

vi.mock('@/components/layout/gridPatternBg', () => ({
  GridPattern: () => <div data-testid='grid-pattern' />
}));

describe('HeroCarrossel', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    reducedMotionMock.mockReturnValue(false);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('abre no slide 1 (Linha TP) com h1, índice 01 e "A seguir" do TC4s', () => {
    render(<HeroCarrossel />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Envase de sachês com'
    );
    expect(screen.getByTestId('indice-atual')).toHaveTextContent('01');
    expect(screen.getByText('TC · Sachê 4 soldas')).toBeInTheDocument();
    expect(screen.getByAltText('Envasadora Linha TP')).toBeInTheDocument();
  });

  it('seta próximo avança para o TC4s (h2, rota da ficha, índice 02)', () => {
    render(<HeroCarrossel />);
    fireEvent.click(screen.getByRole('button', { name: 'Próximo slide' }));
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Sachês com 4 soldas'
    );
    expect(screen.getByRole('link', { name: /conhecer/i })).toHaveAttribute(
      'href',
      '/maquinas/envasadora-saches-4-soldas-tc4s-1-via'
    );
    expect(screen.getByTestId('indice-atual')).toHaveTextContent('02');
    expect(screen.getByText('Stick · 1 a 4 vias')).toBeInTheDocument();
  });

  it('seta anterior faz o wrap para o último slide (Pouch)', () => {
    render(<HeroCarrossel />);
    fireEvent.click(screen.getByRole('button', { name: 'Slide anterior' }));
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Alta velocidade para'
    );
    expect(screen.getByTestId('indice-atual')).toHaveTextContent('04');
  });

  it('a barra de progresso dura o tempo do autoplay', () => {
    render(<HeroCarrossel />);
    expect(screen.getByTestId('barra-autoplay').style.animationDuration).toBe(
      `${AUTOPLAY_MS}ms`
    );
  });

  it('autoplay avança sozinho após 7s', () => {
    render(<HeroCarrossel />);
    act(() => {
      vi.advanceTimersByTime(7000);
    });
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Sachês com 4 soldas'
    );
  });

  it('reduced motion: sem autoplay e anéis estáticos', () => {
    reducedMotionMock.mockReturnValue(true);
    render(<HeroCarrossel />);
    act(() => {
      vi.advanceTimersByTime(7000);
    });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Envase de sachês com'
    );
    expect(screen.queryAllByTestId('hero-ring-pulso')).toHaveLength(0);
  });
});
