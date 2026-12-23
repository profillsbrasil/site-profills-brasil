import { render, screen } from '@testing-library/react';

import { HeroSlideCopy } from '../heroSlideCopy';
import { SLIDES } from '../slideData';
import { describe, expect, it } from 'vitest';

describe('HeroSlideCopy', () => {
  it('renderiza lockup, headline em 2 linhas nowrap, descrição, specs com "até" e CTA', () => {
    render(<HeroSlideCopy slide={SLIDES[0]} primeiro />);

    expect(screen.getByText('Linha TP')).toBeInTheDocument();
    expect(screen.getByText('Envasadora de sachês')).toBeInTheDocument();

    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('Envase de sachês com');
    expect(h1).toHaveTextContent('precisão e versatilidade');
    expect(screen.getByText('Envase de sachês com')).toHaveClass(
      'whitespace-nowrap'
    );
    expect(screen.getByText('precisão e versatilidade')).toHaveClass(
      'whitespace-nowrap'
    );

    expect(screen.getByText(/polpas, laticínios, molhos/i)).toBeInTheDocument();
    expect(screen.getByText('até')).toBeInTheDocument();
    expect(screen.getByText('3.000')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /conhecer/i })).toHaveAttribute(
      'href',
      '/maquinas/envasadora-saches-liquidos-linha-tp'
    );
  });

  it('link do WhatsApp abre wa.me em nova aba', () => {
    render(<HeroSlideCopy slide={SLIDES[0]} primeiro />);

    const whats = screen.getByRole('link', {
      name: /falar com um especialista/i
    });

    expect(whats).toHaveAttribute('href', expect.stringContaining('wa.me'));
    expect(whats).toHaveAttribute('target', '_blank');
  });

  it('slide que não é o primeiro usa h2 (um só h1 na página)', () => {
    render(<HeroSlideCopy slide={SLIDES[1]} primeiro={false} />);
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Sachês com 4 soldas'
    );
  });

  it('modo estático (reduced motion) renderiza o conteúdo sem cascata', () => {
    render(<HeroSlideCopy slide={SLIDES[0]} primeiro estatico />);

    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('Envase de sachês com');
    expect(h1).toHaveTextContent('precisão e versatilidade');
    expect(screen.getByRole('link', { name: /conhecer/i })).toHaveAttribute(
      'href',
      '/maquinas/envasadora-saches-liquidos-linha-tp'
    );
  });
});
