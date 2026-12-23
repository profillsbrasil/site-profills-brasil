import { IndicacaoProvider } from '@/components/indicacao/indicacaoProvider';
import { render, screen } from '@testing-library/react';

import CardFaq from '../cardFaq';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/image', () => ({ default: 'img' }));

vi.mock('@/components/ui/blur-fade', () => ({
  BlurFade: ({ children }: { children: React.ReactNode }) => <>{children}</>
}));

vi.mock('@/components/magicui/highlighter', () => ({
  Highlighter: ({ children }: { children: React.ReactNode }) => <>{children}</>
}));

describe('CardFaq', () => {
  it('"Fale com nossa equipe" abre o WhatsApp de Vendas', () => {
    render(
      <IndicacaoProvider>
        <CardFaq />
      </IndicacaoProvider>
    );

    expect(
      screen.getByRole('link', { name: 'Fale com nossa equipe' })
    ).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/5541997851998')
    );
  });
});
